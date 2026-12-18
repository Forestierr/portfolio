import { ArrowRight, Calendar, Clock, Rss } from "lucide-react";
import type React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";
import SEO from "../components/SEO";
import SkillCard from "../components/SkillCard";
import TerminalPrompt from "../components/TerminalPrompt";
import { useFetch } from "../hooks/useFetch";
import type { BlogPost, Project } from "../types";
import { calculateReadTime, getLocalizedLang } from "../utils/blog";

const Home: React.FC = () => {
	const { t, i18n } = useTranslation();
	const lang = getLocalizedLang(i18n.language);

	const { data: projectList, loading: loadingProjects } =
		useFetch<Project[]>("/api/projects");
	const { data: blogList, loading: loadingBlog } =
		useFetch<BlogPost[]>("/api/blog");

	const featuredProjects = (projectList || [])
		.filter((p) => !p.isDraft)
		.sort(
			(a, b) =>
				Number(!!b.featured) - Number(!!a.featured) ||
				new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime(),
		)
		.slice(0, 4)
		.map((p) => ({
			...p,
			title: p.translations?.[lang]?.title || p.title,
			description: p.translations?.[lang]?.description || p.description,
			tags: p.translations?.[lang]?.tags || p.tags,
		}));

	const recentPosts = (blogList || [])
		.filter((p) => !p.isDraft)
		.sort(
			(a, b) =>
				new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime(),
		)
		.slice(0, 3);

	return (
		<div className="space-y-12">
			<SEO title={t("seo.home_title")} />
			<section>
				<TerminalPrompt path="~">
					<span className="text-white">whoami</span>
				</TerminalPrompt>

				<div className="pl-0 sm:pl-4 md:pl-8 border-l-0 sm:border-l-2 border-white/20 mt-4 space-y-6">
					<h1 className="text-3xl sm:text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none">
						{t("home.hero_title_1")} <br />
						<span className="bg-white text-black px-2 inline-block mt-2 sm:mt-0 text-xl sm:text-3xl md:text-4xl align-top font-bold tracking-normal">
							{t("home.hero_title_2")}
						</span>
					</h1>

					<p className="text-base sm:text-lg max-w-2xl leading-relaxed opacity-80">
						{t("home.bio")}
					</p>

					<div className="flex flex-col sm:flex-row gap-4 pt-4">
						<button
							type="button"
							className="terminal-button uppercase font-bold tracking-widest text-sm sm:text-base"
						>
							{t("home.cv_btn")}
						</button>
						<Link
							to="/contact"
							className="terminal-button uppercase font-bold tracking-widest opacity-80 hover:opacity-100 text-sm sm:text-base text-center inline-block"
						>
							{t("home.contact_btn")}
						</Link>
					</div>
				</div>
			</section>

			<section>
				<TerminalPrompt path="~">
					<span className="text-white">{t("home.cat_skills")}</span>
				</TerminalPrompt>

				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-4 pl-0 sm:pl-4 md:pl-8">
					<SkillCard
						title={t("home.skill_hw")}
						skills={[
							"ESP32 / Microcontrollers",
							"VHDL / FPGA",
							"Linux Drivers",
							"Electronics (CFC)",
						]}
					/>
					<SkillCard
						title={t("home.skill_lang")}
						skills={[
							"C / C++ / Rust",
							"Python / Flask",
							"TypeScript / Next.js",
							"Java / Dart",
						]}
					/>
					<SkillCard
						title={t("home.skill_tools")}
						skills={[
							"Linux (Arch/Debian)",
							"Docker / CI-CD",
							"Git / GitHub",
							"Oscilloscopes / KiCad",
						]}
					/>
				</div>
			</section>

			<section>
				<TerminalPrompt path="~">
					<span className="text-white">{t("home.featured_projects_cmd")}</span>
				</TerminalPrompt>

				<div className="mt-4 pl-0 sm:pl-4 md:pl-8">
					{loadingProjects ? (
						<div className="animate-pulse py-6 text-sm uppercase opacity-60">
							{t("common.loading")}
						</div>
					) : (
						<>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
								{featuredProjects.map((project) => (
									<ProjectCard key={project.id} project={project} />
								))}
							</div>
							<div className="mt-4 flex justify-end">
								<Link
									to="/projects"
									className="terminal-link inline-flex items-center gap-2 text-xs sm:text-sm uppercase font-bold tracking-widest"
								>
									[ {t("home.view_all_projects")} <ArrowRight size={14} /> ]
								</Link>
							</div>
						</>
					)}
				</div>
			</section>

			<section>
				<TerminalPrompt path="~">
					<span className="text-white">{t("home.recent_blog_cmd")}</span>
				</TerminalPrompt>

				<div className="mt-4 pl-0 sm:pl-4 md:pl-8">
					{loadingBlog ? (
						<div className="animate-pulse py-6 text-sm uppercase opacity-60">
							{t("common.searching")}
						</div>
					) : (
						<>
							<div className="border-2 border-white/30 divide-y divide-white/20">
								{recentPosts.map((post) => {
									const title = post.translations?.[lang]?.title || post.title;
									const summary =
										post.translations?.[lang]?.summary || post.summary;
									const content =
										post.translations?.[lang]?.content || post.content;
									const tags =
										post.translations?.[lang]?.tags || post.tags || [];
									const readTime = content
										? calculateReadTime(content)
										: post.readTime;

									return (
										<Link
											key={post.id}
											to={`/blog/${post.slug}`}
											className="block p-4 hover:bg-white/5 transition-colors group space-y-1.5"
										>
											<div className="flex flex-wrap items-center gap-3 text-xs opacity-60">
												<span className="inline-flex items-center gap-1">
													<Calendar size={12} /> {post.date}
												</span>
												<span className="inline-flex items-center gap-1">
													<Clock size={12} /> {readTime}
												</span>
												{tags.map((tag) => (
													<span
														key={tag}
														className="border border-white/40 px-1.5 py-0.5 uppercase text-[10px]"
													>
														{tag}
													</span>
												))}
											</div>
											<h3 className="text-base sm:text-lg font-bold uppercase tracking-tight group-hover:bg-white group-hover:text-black inline-block transition-colors px-1 -mx-1">
												{title}
											</h3>
											<p className="text-sm opacity-75 line-clamp-1">
												{summary}
											</p>
										</Link>
									);
								})}
							</div>
							<div className="mt-4 flex flex-wrap justify-between items-center gap-4">
								<a
									href="/rss.xml"
									target="_blank"
									rel="noopener noreferrer"
									className="terminal-link inline-flex items-center gap-1.5 text-xs uppercase font-bold opacity-70 hover:opacity-100"
								>
									<Rss size={12} /> [ {t("blog.rss_feed")} ]
								</a>
								<Link
									to="/blog"
									className="terminal-link inline-flex items-center gap-2 text-xs sm:text-sm uppercase font-bold tracking-widest"
								>
									[ {t("home.view_all_blog")} <ArrowRight size={14} /> ]
								</Link>
							</div>
						</>
					)}
				</div>
			</section>

			<section className="text-center py-12 border-t-2 border-white/10">
				<p className="text-gray-500 italic">{t("home.quote")}</p>
			</section>
		</div>
	);
};

export default Home;
