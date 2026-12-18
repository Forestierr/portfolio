import type React from "react";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import AdminBlogForm from "../components/admin/AdminBlogForm";
import AdminHeader from "../components/admin/AdminHeader";
import AdminItemList from "../components/admin/AdminItemList";
import AdminProjectForm from "../components/admin/AdminProjectForm";
import SEO from "../components/SEO";
import type { BlogPost, Project } from "../types";
import { calculateReadTime, slugify } from "../utils/blog";

const parseTags = (raw: string | string[] | undefined): string[] => {
	if (Array.isArray(raw)) {
		return raw.map((tag) => tag.trim()).filter(Boolean);
	}
	if (typeof raw === "string") {
		return raw
			.split(",")
			.map((tag) => tag.trim())
			.filter(Boolean);
	}
	return [];
};

const AdminDashboard: React.FC = () => {
	const { t } = useTranslation();
	const [activeTab, setActiveTab] = useState<"projects" | "blog">("projects");
	const [status, setStatus] = useState("");
	const [projects, setProjects] = useState<Project[]>([]);
	const [posts, setPosts] = useState<BlogPost[]>([]);
	const [editingId, setEditingId] = useState<string | null>(null);
	const navigate = useNavigate();

	const [translations, setTranslations] = useState<any>({ en: {} });

	const [project, setProject] = useState({
		title: "",
		description: "",
		content: "",
		image: "",
		tags: "",
		link: "",
		repo: "",
		blogSlug: "",
		date: new Date().toISOString().slice(0, 7),
		featured: false,
		isDraft: false,
	});

	const [blog, setBlog] = useState({
		title: "",
		slug: "",
		summary: "",
		content: "",
		tags: "",
		projectId: "",
		repo: "",
		liveUrl: "",
		date: new Date().toISOString().slice(0, 10),
		readTime: "5 min",
		isDraft: false,
	});

	const getAuthHeaders = useCallback((includeJson = true) => {
		const token = localStorage.getItem("adminToken") || "";
		return {
			...(includeJson ? { "Content-Type": "application/json" } : {}),
			...(token ? { Authorization: `Bearer ${token}` } : {}),
		};
	}, []);

	const handleUnauthorized = useCallback(
		(res: Response) => {
			if (res.status === 401) {
				localStorage.removeItem("adminToken");
				setStatus("UNAUTHORIZED");
				navigate("/admin");
				return true;
			}
			return false;
		},
		[navigate],
	);

	const fetchData = useCallback(async () => {
		try {
			const [projRes, blogRes] = await Promise.all([
				fetch("/api/projects"),
				fetch("/api/blog"),
			]);
			setProjects(await projRes.json());
			setPosts(await blogRes.json());
		} catch (_err) {
			setStatus("ERROR_FETCHING_DATA");
		}
	}, []);

	useEffect(() => {
		const token = localStorage.getItem("adminToken");
		if (!token) {
			navigate("/admin");
			return;
		}
		fetch("/api/auth/verify", { headers: getAuthHeaders(false) })
			.then((res) => {
				if (res.status === 401) {
					localStorage.removeItem("adminToken");
					navigate("/admin");
					return;
				}
				fetchData();
			})
			.catch(() => {
				fetchData();
			});
	}, [navigate, fetchData, getAuthHeaders]);

	const handleLogout = async () => {
		try {
			await fetch("/api/logout", {
				method: "POST",
				headers: getAuthHeaders(false),
			});
		} catch (_err) {
			// Ignore network errors during logout
		}
		localStorage.removeItem("adminToken");
		navigate("/admin");
	};

	const resetForms = () => {
		setEditingId(null);
		setTranslations({ en: {} });
		setProject({
			title: "",
			description: "",
			content: "",
			image: "",
			tags: "",
			link: "",
			repo: "",
			blogSlug: "",
			date: new Date().toISOString().slice(0, 7),
			featured: false,
			isDraft: false,
		});
		setBlog({
			title: "",
			slug: "",
			summary: "",
			content: "",
			tags: "",
			projectId: "",
			repo: "",
			liveUrl: "",
			date: new Date().toISOString().slice(0, 10),
			readTime: "5 min",
			isDraft: false,
		});
	};

	const autoTranslate = async (type: "projects" | "blog") => {
		setStatus("TRANSLATING...");
		const fields: Record<string, string> =
			type === "projects"
				? {
						title: project.title,
						description: project.description,
						...(project.content ? { content: project.content } : {}),
					}
				: { title: blog.title, summary: blog.summary, content: blog.content };

		const translated: any = {};
		try {
			for (const [key, value] of Object.entries(fields)) {
				const res = await fetch("/api/translate", {
					method: "POST",
					headers: getAuthHeaders(),
					body: JSON.stringify({ text: value, targetLang: "en-US" }),
				});
				if (handleUnauthorized(res)) return;
				const data = await res.json();
				translated[key] = data.text;
			}
			setTranslations({
				...translations,
				en: { ...translations.en, ...translated },
			});
			setStatus("TRANSLATION_COMPLETE");
		} catch (_err) {
			setStatus("TRANSLATION_FAILED");
		}
	};

	const autoCorrect = async (type: "projects" | "blog") => {
		setStatus("CORRECTING...");
		const text = type === "projects" ? project.description : blog.content;

		try {
			const res = await fetch("/api/correct", {
				method: "POST",
				headers: getAuthHeaders(),
				body: JSON.stringify({ text, lang: "fr" }),
			});
			if (handleUnauthorized(res)) return;
			if (res.ok) {
				const data = await res.json();
				if (type === "projects")
					setProject({ ...project, description: data.text });
				else setBlog({ ...blog, content: data.text });
				setStatus("CORRECTION_COMPLETE");
			} else {
				const data = await res.json();
				setStatus(data.error || "CORRECTION_UNAVAILABLE");
			}
		} catch (_err) {
			setStatus("CORRECTION_FAILED");
		}
	};

	const saveProject = async (e: React.FormEvent) => {
		e.preventDefault();
		setStatus(editingId ? "UPDATING_PROJECT..." : "SAVING_PROJECT...");
		const url = editingId ? `/api/projects/${editingId}` : "/api/projects";
		const method = editingId ? "PUT" : "POST";

		const enTags = parseTags(translations.en?.tags);
		const formattedTranslations = {
			...translations,
			en: {
				...translations.en,
				...(enTags.length > 0 ? { tags: enTags } : { tags: undefined }),
			},
		};

		try {
			const res = await fetch(url, {
				method,
				headers: getAuthHeaders(),
				body: JSON.stringify({
					...project,
					tags: parseTags(project.tags),
					translations: formattedTranslations,
				}),
			});
			if (handleUnauthorized(res)) return;
			if (res.ok) {
				setStatus(editingId ? "PROJECT_UPDATED" : "PROJECT_SAVED");
				resetForms();
				fetchData();
			}
		} catch (_err) {
			setStatus("ERROR_PERSISTING_DATA");
		}
	};

	const deleteProject = async (id: string) => {
		if (!confirm(`CONFIRM_DELETION: project/${id}`)) return;
		try {
			const res = await fetch(`/api/projects/${id}`, {
				method: "DELETE",
				headers: getAuthHeaders(false),
			});
			if (handleUnauthorized(res)) return;
			if (res.ok) {
				setStatus("PROJECT_DELETED");
				fetchData();
			}
		} catch (_err) {
			setStatus("ERROR_DELETING_PROJECT");
		}
	};

	const editProject = (p: Project) => {
		setEditingId(p.id);
		setTranslations({
			...(p.translations || { en: {} }),
			en: {
				...(p.translations?.en || {}),
				tags: Array.isArray(p.translations?.en?.tags)
					? p.translations.en.tags.join(", ")
					: p.translations?.en?.tags || "",
			},
		});
		setProject({
			title: p.title,
			description: p.description,
			content: p.content || "",
			image: p.image || "",
			tags: p.tags.join(", "),
			link: p.link,
			repo: p.repo || "",
			blogSlug: p.blogSlug || "",
			date: p.date,
			featured: !!p.featured,
			isDraft: !!p.isDraft,
		});
		setActiveTab("projects");
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	const saveBlog = async (e: React.FormEvent) => {
		e.preventDefault();
		setStatus(editingId ? "UPDATING_ARTICLE..." : "SAVING_ARTICLE...");
		const url = editingId ? `/api/blog/${editingId}` : "/api/blog";
		const method = editingId ? "PUT" : "POST";

		const cleanSlug = slugify(blog.slug || blog.title);
		const computedReadTime =
			blog.readTime || calculateReadTime(blog.content || "");

		try {
			const res = await fetch(url, {
				method,
				headers: getAuthHeaders(),
				body: JSON.stringify({
					...blog,
					slug: cleanSlug,
					readTime: computedReadTime,
					tags: parseTags(blog.tags),
					translations,
				}),
			});
			if (handleUnauthorized(res)) return;
			if (res.ok) {
				setStatus(editingId ? "ARTICLE_UPDATED" : "ARTICLE_PUBLISHED");
				resetForms();
				fetchData();
			}
		} catch (_err) {
			setStatus("ERROR_PERSISTING_DATA");
		}
	};

	const deleteBlog = async (id: string) => {
		if (!confirm(`CONFIRM_DELETION: blog/${id}`)) return;
		try {
			const res = await fetch(`/api/blog/${id}`, {
				method: "DELETE",
				headers: getAuthHeaders(false),
			});
			if (handleUnauthorized(res)) return;
			if (res.ok) {
				setStatus("ARTICLE_DELETED");
				fetchData();
			}
		} catch (_err) {
			setStatus("ERROR_DELETING_ARTICLE");
		}
	};

	const editBlog = (p: BlogPost) => {
		setEditingId(p.id);
		setTranslations(p.translations || { en: {} });
		setBlog({
			title: p.title,
			slug: p.slug,
			summary: p.summary,
			content: p.content,
			tags: (p.tags || []).join(", "),
			projectId: p.projectId || "",
			repo: p.repo || "",
			liveUrl: p.liveUrl || "",
			date: p.date,
			readTime: p.readTime,
			isDraft: !!p.isDraft,
		});
		setActiveTab("blog");
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	const BLOG_TEMPLATES = {
		tutorial:
			"## Introduction\nBriefly describe what we will build.\n\n## Prerequisites\n- Knowledge of X\n- Tool Y installed\n\n## Implementation\nStep-by-step guide goes here.\n\n## Conclusion\nFinal thoughts.",
		release:
			"## Features\n- Added X functionality\n- Improved Y performance\n\n## Bug Fixes\n- Fixed Z crash\n\n## Contributors\nThanks to everyone involved!",
		thought:
			"## Context\nI've been thinking about X lately...\n\n> Quote or main point here\n\nWhat do you think? Let me know!",
	};

	const loadTemplate = (type: keyof typeof BLOG_TEMPLATES) => {
		setBlog({ ...blog, content: BLOG_TEMPLATES[type] });
	};

	return (
		<div className="space-y-8 pb-20">
			<SEO title={t("seo.admin_title")} />
			<AdminHeader
				activeTab={activeTab}
				setActiveTab={setActiveTab}
				handleLogout={handleLogout}
				resetForms={resetForms}
			/>

			{status && (
				<div className="border-2 border-white p-2 text-center animate-pulse uppercase text-sm font-bold">
					{status}
				</div>
			)}

			<div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
				{activeTab === "projects" ? (
					<>
						<div className="xl:col-span-2">
							<AdminProjectForm
								editingId={editingId}
								project={project}
								setProject={setProject}
								translations={translations}
								setTranslations={setTranslations}
								autoCorrect={() => autoCorrect("projects")}
								autoTranslate={() => autoTranslate("projects")}
								onSubmit={saveProject}
								onCancel={resetForms}
							/>
						</div>
						<AdminItemList
							title="Existing_Projects"
							items={projects}
							getId={(p) => p.id}
							renderTitle={(p) => p.title}
							renderDate={(p) => p.date}
							isDraft={(p) => !!p.isDraft}
							onEdit={editProject}
							onDelete={deleteProject}
						/>
					</>
				) : (
					<>
						<div className="xl:col-span-2">
							<AdminBlogForm
								editingId={editingId}
								blog={blog}
								setBlog={setBlog}
								translations={translations}
								setTranslations={setTranslations}
								autoCorrect={() => autoCorrect("blog")}
								autoTranslate={() => autoTranslate("blog")}
								loadTemplate={loadTemplate}
								onSubmit={saveBlog}
								onCancel={resetForms}
							/>
						</div>
						<AdminItemList
							title="Existing_Articles"
							items={posts}
							getId={(p) => p.id}
							renderTitle={(p) => p.title}
							renderDate={(p) => p.date}
							isDraft={(p) => !!p.isDraft}
							onEdit={editBlog}
							onDelete={deleteBlog}
						/>
					</>
				)}
			</div>
		</div>
	);
};

export default AdminDashboard;
