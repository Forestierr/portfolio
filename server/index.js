const crypto = require("node:crypto");
const path = require("node:path");

// Only load dotenv in development. In production (Docker), env vars are injected directly.
if (process.env.NODE_ENV !== "production") {
	require("dotenv").config({ path: path.join(__dirname, ".env") });
	require("dotenv").config({ path: path.join(__dirname, "../.env") });
}

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const fs = require("node:fs").promises;
const deepl = require("deepl-node");

const app = express();
const PORT = process.env.PORT || 5000;
const DATA_FILE = path.join(__dirname, "data.json");
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin";
const STATIC_ADMIN_TOKEN = process.env.ADMIN_TOKEN || "";

const SESSION_TTL_MS = 24 * 60 * 60 * 1000;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const MAX_LOGIN_ATTEMPTS = 10;

const activeSessions = new Map();
const loginAttempts = new Map();

if (process.env.NODE_ENV === "production" && ADMIN_PASSWORD === "admin") {
	console.warn(
		"[SECURITY WARNING] ADMIN_PASSWORD is using the default value 'admin' in production!",
	);
}

function safeEqual(a, b) {
	if (typeof a !== "string" || typeof b !== "string") return false;
	const bufA = Buffer.from(a, "utf8");
	const bufB = Buffer.from(b, "utf8");
	if (bufA.length !== bufB.length) return false;
	return crypto.timingSafeEqual(bufA, bufB);
}

function extractBearerToken(req) {
	const header = req.headers.authorization;
	if (!header || typeof header !== "string") return "";
	const match = header.match(/^Bearer\s+(.+)$/i);
	return match ? match[1].trim() : "";
}

function isValidToken(token) {
	if (!token) return false;
	if (STATIC_ADMIN_TOKEN && safeEqual(token, STATIC_ADMIN_TOKEN)) {
		return true;
	}
	const expiresAt = activeSessions.get(token);
	if (!expiresAt) return false;
	if (expiresAt <= Date.now()) {
		activeSessions.delete(token);
		return false;
	}
	return true;
}

function requireAuth(req, res, next) {
	const token = extractBearerToken(req);
	if (!isValidToken(token)) {
		return res.status(401).json({ error: "Unauthorized" });
	}
	return next();
}

function getClientIp(req) {
	const forwarded = req.headers["x-forwarded-for"];
	if (typeof forwarded === "string" && forwarded.length > 0) {
		return forwarded.split(",")[0].trim();
	}
	return req.ip || req.socket?.remoteAddress || "unknown";
}

// Initialize DeepL
let translator = null;
if (process.env.DEEPL_API_KEY) {
	translator = new deepl.Translator(process.env.DEEPL_API_KEY);
}

app.use(cors());
app.use(bodyParser.json());

// Helper to resolve public base URL
function getBaseUrl(req) {
	if (process.env.BASE_URL) {
		return process.env.BASE_URL.replace(/\/+$/, "");
	}
	const proto = req.headers["x-forwarded-proto"] || req.protocol || "http";
	const host = req.headers["x-forwarded-host"] || req.headers.host;
	return host ? `${proto}://${host}` : "https://rob1forest.com";
}

function escapeXml(str = "") {
	return String(str)
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&apos;");
}

function escapeHtmlAttr(str = "") {
	return String(str)
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&#39;");
}

function sanitizeSlug(text = "") {
	return String(text)
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "");
}

function extractFirstMarkdownImage(md = "") {
	const match = String(md).match(/!\[[^\]]*\]\(([^)]+)\)/);
	return match ? match[1].trim() : "";
}

function resolveAbsoluteImage(img, baseUrl) {
	if (!img) return `${baseUrl}/terminal_512x512.png`;
	if (/^https?:\/\//i.test(img)) return img;
	return `${baseUrl}${img.startsWith("/") ? "" : "/"}${img}`;
}

function resolvePageMeta(reqPath, data, baseUrl) {
	const siteName = "Robin Forestier";
	const defaultDescription =
		"Portfolio de Robin Forestier, développeur suisse spécialisé en systèmes embarqués, C/C++, Rust, ESP32, VHDL et développement web.";
	const defaultImage = `${baseUrl}/terminal_512x512.png`;
	const normalizedPath = reqPath === "/" ? "/" : reqPath.replace(/\/+$/, "");

	const blogMatch = normalizedPath.match(/^\/blog\/([^/]+)$/);
	if (blogMatch) {
		const requestedSlug = decodeURIComponent(blogMatch[1]);
		const cleanSlug = sanitizeSlug(requestedSlug);
		const post = (data.blogPosts || []).find(
			(p) =>
				p.isDraft !== true &&
				(p.slug === requestedSlug || p.slug === cleanSlug),
		);
		if (post) {
			const linkedProject = post.projectId
				? (data.projects || []).find((pr) => pr.id === post.projectId)
				: null;
			const mdImage = extractFirstMarkdownImage(post.content);
			return {
				title: `${post.title} | ${siteName}`,
				description: post.summary || defaultDescription,
				url: `${baseUrl}/blog/${encodeURIComponent(post.slug)}`,
				type: "article",
				siteName,
				image: resolveAbsoluteImage(mdImage || linkedProject?.image, baseUrl),
			};
		}
	}

	const projectMatch = normalizedPath.match(/^\/projects\/([^/]+)$/);
	if (projectMatch) {
		const projectId = decodeURIComponent(projectMatch[1]);
		const project = (data.projects || []).find(
			(p) => p.isDraft !== true && p.id === projectId,
		);
		if (project) {
			return {
				title: `${project.title} | ${siteName}`,
				description: project.description || defaultDescription,
				url: `${baseUrl}/projects/${encodeURIComponent(project.id)}`,
				type: "website",
				siteName,
				image: resolveAbsoluteImage(project.image, baseUrl),
			};
		}
	}

	const staticPages = {
		"/": {
			title: `Accueil | ${siteName}`,
			description: defaultDescription,
		},
		"/projects": {
			title: `Projets | ${siteName}`,
			description:
				"Sélection de projets embarqués, Rust, ESP32, Web et outillage par Robin Forestier.",
		},
		"/blog": {
			title: `Blog | ${siteName}`,
			description:
				"Articles techniques sur les systèmes embarqués, Rust, ESP32, Next.js et le développement logiciel.",
		},
		"/terminal": {
			title: `Terminal | ${siteName}`,
			description:
				"Terminal UNIX interactif dans le navigateur pour explorer le portfolio de Robin Forestier.",
		},
		"/contact": {
			title: `Contact | ${siteName}`,
			description:
				"Contacter Robin Forestier (GitHub, LinkedIn, Email) — Développeur Systèmes Embarqués en Suisse.",
		},
	};

	const page = staticPages[normalizedPath] || {
		title: `${siteName} | Développeur Systèmes Embarqués`,
		description: defaultDescription,
	};

	return {
		title: page.title,
		description: page.description,
		url: `${baseUrl}${normalizedPath === "/" ? "/" : normalizedPath}`,
		type: "website",
		siteName,
		image: defaultImage,
	};
}

function injectSeoMeta(html, meta) {
	const block = [
		`<title data-rh="true">${escapeHtmlAttr(meta.title)}</title>`,
		`    <meta name="description" content="${escapeHtmlAttr(meta.description)}" data-rh="true" />`,
		`    <link rel="canonical" href="${escapeHtmlAttr(meta.url)}" data-rh="true" />`,
		`    <meta property="og:type" content="${escapeHtmlAttr(meta.type)}" data-rh="true" />`,
		`    <meta property="og:site_name" content="${escapeHtmlAttr(meta.siteName)}" data-rh="true" />`,
		`    <meta property="og:url" content="${escapeHtmlAttr(meta.url)}" data-rh="true" />`,
		`    <meta property="og:title" content="${escapeHtmlAttr(meta.title)}" data-rh="true" />`,
		`    <meta property="og:description" content="${escapeHtmlAttr(meta.description)}" data-rh="true" />`,
		`    <meta property="og:image" content="${escapeHtmlAttr(meta.image)}" data-rh="true" />`,
		`    <meta name="twitter:card" content="summary_large_image" data-rh="true" />`,
		`    <meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" data-rh="true" />`,
		`    <meta name="twitter:description" content="${escapeHtmlAttr(meta.description)}" data-rh="true" />`,
		`    <meta name="twitter:image" content="${escapeHtmlAttr(meta.image)}" data-rh="true" />`,
	].join("\n");

	return html.replace(
		/<!-- SEO_META_START -->[\s\S]*?<!-- SEO_META_END -->/,
		`<!-- SEO_META_START -->\n    ${block}\n    <!-- SEO_META_END -->`,
	);
}

// Dynamic robots.txt with absolute Sitemap URL
app.get("/robots.txt", (req, res) => {
	const baseUrl = getBaseUrl(req);
	res.type("text/plain");
	res.send(
		`User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${baseUrl}/sitemap.xml\n`,
	);
});

// Redirect legacy Livres en classe slug with trailing --
app.get("/blog/du-neuf-pour-livres-en-classe--", (_req, res) => {
	res.redirect(301, "/blog/du-neuf-pour-livres-en-classe");
});

// Static files (Production — index: false so HTML pages receive dynamic Open Graph tags)
const DIST_PATH = path.join(__dirname, "../dist");
app.use(express.static(DIST_PATH, { index: false }));

// Helper to read data
async function readData() {
	try {
		const content = await fs.readFile(DATA_FILE, "utf8");
		return JSON.parse(content);
	} catch (_error) {
		return { projects: [], blogPosts: [] };
	}
}

// Helper to write data
async function writeData(data) {
	await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2));
}

// Auth Endpoints
app.post("/api/login", (req, res) => {
	const ip = getClientIp(req);
	const now = Date.now();
	const record = loginAttempts.get(ip);

	if (record && now < record.resetAt && record.count >= MAX_LOGIN_ATTEMPTS) {
		return res
			.status(429)
			.json({ error: "Too many login attempts. Try again later." });
	}

	const password = req.body?.password;
	if (safeEqual(password, ADMIN_PASSWORD)) {
		loginAttempts.delete(ip);
		const token = crypto.randomBytes(32).toString("hex");
		activeSessions.set(token, now + SESSION_TTL_MS);
		return res.json({ token });
	}

	if (!record || now >= record.resetAt) {
		loginAttempts.set(ip, { count: 1, resetAt: now + LOGIN_WINDOW_MS });
	} else {
		record.count += 1;
	}
	return res.status(401).json({ error: "Unauthorized" });
});

app.post("/api/logout", (req, res) => {
	const token = extractBearerToken(req);
	if (token) {
		activeSessions.delete(token);
	}
	res.status(204).end();
});

app.get("/api/auth/verify", requireAuth, (_req, res) => {
	res.json({ ok: true });
});

// DeepL API Endpoints (Protected)
app.post("/api/translate", requireAuth, async (req, res) => {
	if (!translator)
		return res.status(500).json({ error: "DeepL API key not configured" });
	const { text, targetLang } = req.body;
	try {
		const result = await translator.translateText(
			text,
			null,
			targetLang || "en-US",
		);
		res.json({ text: result.text });
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
});

// Note: DeepL Write requires Pro key, we'll try it but handle errors (Protected)
app.post("/api/correct", requireAuth, async (req, res) => {
	if (!translator)
		return res.status(500).json({ error: "DeepL API key not configured" });
	const { text, lang } = req.body;
	try {
		if (typeof translator.correctText === "function") {
			const result = await translator.correctText(text, {
				targetLang: lang || "fr",
			});
			res.json({ text: result.text });
		} else {
			res.status(501).json({
				error:
					"DeepL Write (correctText) not supported by current library version or plan",
			});
		}
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
});

// Project Routes
app.get("/api/projects", async (_req, res) => {
	const data = await readData();
	res.json(data.projects);
});

app.get("/api/projects/:id", async (req, res) => {
	const data = await readData();
	const project = data.projects.find((p) => p.id === req.params.id);
	if (project) {
		res.json(project);
	} else {
		res.status(404).json({ error: "Project not found" });
	}
});

app.post("/api/projects", requireAuth, async (req, res) => {
	const data = await readData();
	const newProject = { ...req.body, id: Date.now().toString() };
	data.projects.push(newProject);
	await writeData(data);
	res.status(201).json(newProject);
});

app.put("/api/projects/:id", requireAuth, async (req, res) => {
	const data = await readData();
	const index = data.projects.findIndex((p) => p.id === req.params.id);
	if (index !== -1) {
		data.projects[index] = { ...req.body, id: req.params.id };
		await writeData(data);
		res.json(data.projects[index]);
	} else {
		res.status(404).json({ error: "Project not found" });
	}
});

app.delete("/api/projects/:id", requireAuth, async (req, res) => {
	const data = await readData();
	data.projects = data.projects.filter((p) => p.id !== req.params.id);
	await writeData(data);
	res.status(204).end();
});

// Blog Routes
app.get("/api/blog", async (_req, res) => {
	const data = await readData();
	res.json(data.blogPosts);
});

app.get("/api/blog/:slug", async (req, res) => {
	const data = await readData();
	const requestedSlug = req.params.slug;
	const normalizedSlug = sanitizeSlug(requestedSlug);
	const post = data.blogPosts.find(
		(p) => p.slug === requestedSlug || p.slug === normalizedSlug,
	);
	if (post) {
		res.json(post);
	} else {
		res.status(404).json({ error: "Post not found" });
	}
});

app.post("/api/blog", requireAuth, async (req, res) => {
	const data = await readData();
	const slugSource = req.body.slug || req.body.title || "";
	const newPost = {
		...req.body,
		slug: sanitizeSlug(slugSource),
		id: Date.now().toString(),
	};
	data.blogPosts.push(newPost);
	await writeData(data);
	res.status(201).json(newPost);
});

app.put("/api/blog/:id", requireAuth, async (req, res) => {
	const data = await readData();
	const index = data.blogPosts.findIndex((p) => p.id === req.params.id);
	if (index !== -1) {
		const slugSource = req.body.slug || req.body.title || "";
		data.blogPosts[index] = {
			...req.body,
			slug: slugSource ? sanitizeSlug(slugSource) : data.blogPosts[index].slug,
			id: req.params.id,
		};
		await writeData(data);
		res.json(data.blogPosts[index]);
	} else {
		res.status(404).json({ error: "Post not found" });
	}
});

app.delete("/api/blog/:id", requireAuth, async (req, res) => {
	const data = await readData();
	data.blogPosts = data.blogPosts.filter((p) => p.id !== req.params.id);
	await writeData(data);
	res.status(204).end();
});

// RSS 2.0 Feed Endpoint
app.get("/rss.xml", async (req, res) => {
	const data = await readData();
	const baseUrl = getBaseUrl(req);
	const posts = (data.blogPosts || [])
		.filter((p) => p.isDraft !== true)
		.sort(
			(a, b) =>
				new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime(),
		);

	const items = posts
		.map((p) => {
			const link = `${baseUrl}/blog/${encodeURIComponent(p.slug)}`;
			const pubDate = p.date
				? new Date(p.date).toUTCString()
				: new Date().toUTCString();
			const categories = (p.tags || [])
				.map((tag) => `<category>${escapeXml(tag)}</category>`)
				.join("");
			return `  <item>
    <title>${escapeXml(p.title)}</title>
    <link>${link}</link>
    <guid isPermaLink="true">${link}</guid>
    <pubDate>${pubDate}</pubDate>
    <description>${escapeXml(p.summary || "")}</description>
    ${categories}
  </item>`;
		})
		.join("\n");

	const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>Robin Forestier — Blog</title>
  <link>${baseUrl}/blog</link>
  <description>Articles techniques sur les systèmes embarqués, le développement logiciel, Rust, ESP32 et l'outillage.</description>
  <language>fr</language>
  <atom:link href="${baseUrl}/rss.xml" rel="self" type="application/rss+xml" />
${items}
</channel>
</rss>`;

	res.header("Content-Type", "application/rss+xml; charset=utf-8");
	res.send(rss);
});

// Sitemap Endpoint
app.get("/sitemap.xml", async (req, res) => {
	const data = await readData();
	const baseUrl = getBaseUrl(req);

	const filteredProjects = data.projects.filter((p) => p.isDraft !== true);
	const filteredBlogPosts = data.blogPosts.filter((p) => p.isDraft !== true);

	const lastProjectDate =
		filteredProjects.length > 0
			? filteredProjects.reduce(
					(max, p) => (p.date > max ? p.date : max),
					"2024-01-01",
				)
			: new Date().toISOString().split("T")[0];

	const projectEntries = filteredProjects.map(
		(p) =>
			`<url><loc>${baseUrl}/projects/${p.id}</loc><lastmod>${p.date || new Date().toISOString().split("T")[0]}</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>`,
	);

	const blogEntries = filteredBlogPosts.map(
		(p) =>
			`<url><loc>${baseUrl}/blog/${p.slug}</loc><lastmod>${p.date || new Date().toISOString().split("T")[0]}</lastmod><changefreq>weekly</changefreq><priority>0.7</priority></url>`,
	);

	const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${new Date().toISOString().split("T")[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${baseUrl}/projects</loc>
    <lastmod>${lastProjectDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/blog</loc>
    <lastmod>${new Date().toISOString().split("T")[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/terminal</loc>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>${baseUrl}/contact</loc>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  ${projectEntries.join("\n  ")}
  ${blogEntries.join("\n  ")}
</urlset>`;

	res.header("Content-Type", "application/xml");
	res.send(sitemap);
});

// Fallback to index.html for SPA routing with Server-Side Open Graph Injection
app.get(["/", "/*splat"], async (req, res, next) => {
	if (req.path.startsWith("/api")) {
		return next();
	}

	try {
		const html = await fs.readFile(path.join(DIST_PATH, "index.html"), "utf8");
		const data = await readData();
		const baseUrl = getBaseUrl(req);
		const meta = resolvePageMeta(req.path, data, baseUrl);
		const renderedHtml = injectSeoMeta(html, meta);
		return res.type("html").send(renderedHtml);
	} catch (_err) {
		return next(); // Pass to 404 handler if dist/index.html doesn't exist (e.g. during dev)
	}
});

app.listen(PORT, () => {
	console.log(`Server running on http://localhost:${PORT}`);
});
