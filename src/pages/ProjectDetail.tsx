import {
	ArrowLeft,
	BookOpen,
	Calendar,
	ExternalLink,
	GitBranch as Github,
	Tag,
} from "lucide-react";
import type React from "react";
import { useTranslation } from "react-i18next";
import { Link, Navigate, useParams } from "react-router-dom";
import MarkdownRenderer from "../components/MarkdownRenderer";
import SEO from "../components/SEO";
import TerminalPrompt from "../components/TerminalPrompt";
import { useFetch } from "../hooks/useFetch";
import type { Project } from "../types";
import { getLocalizedLang } from "../utils/blog";

const ProjectDetail: React.FC = () => {
	const { t, i18n } = useTranslation();
	const { id } = useParams<{ id: string }>();
	const { data: project, loading } = useFetch<Project>(`/api/projects/${id}`);

	if (loading) {
		return (
			<div className="animate-pulse py-20 text-center uppercase font-mono">
				{t("common.loading")}
			</div>
		);
	}

	if (!project) {
		return <Navigate to="/projects" replace />;
	}

	const lang = getLocalizedLang(i18n.language);
	const title = project.translations?.[lang]?.title || project.title;
	const description =
		project.translations?.[lang]?.description || project.description;
	const content = project.translations?.[lang]?.content || project.content;
	const tags = project.translations?.[lang]?.tags || project.tags;

	return (
		<div className="space-y-8 pb-20">
			<SEO title={title} description={description} image={project.image} />
			<Link
				to="/projects"
				className="terminal-link inline-flex items-center gap-2 mb-4 uppercase text-sm font-bold"
			>
				<ArrowLeft size={16} /> [ {t("common.back")} ]
			</Link>

			<section>
				<TerminalPrompt path={`~/projects/${project.id}`}>
					<span className="text-white">cat README.md</span>
				</TerminalPrompt>

				<div className="mt-8 pl-0 sm:pl-4 md:pl-8">
					<header className="mb-8 md:mb-12 border-b-2 border-white/20 pb-8">
						<h1 className="text-2xl sm:text-3xl md:text-5xl font-black uppercase tracking-tighter mb-6 leading-tight">
							{title}
						</h1>

						<div className="flex flex-wrap gap-4 md:gap-6 text-xs opacity-60 mb-6">
							<div className="flex items-center gap-2">
								<Calendar size={16} /> {project.date}
							</div>
						</div>

						<div className="flex flex-wrap gap-2 mb-6">
							{tags.map((tag) => (
								<span
									key={tag}
									className="text-xs border border-current px-2 py-0.5 flex items-center gap-1"
								>
									<Tag size={10} /> {tag}
								</span>
							))}
						</div>

						<div className="flex flex-wrap gap-4">
							{project.repo && (
								<a
									href={project.repo}
									target="_blank"
									rel="noopener noreferrer"
									className="terminal-link inline-flex items-center gap-2 uppercase text-sm font-bold"
								>
									<Github size={16} /> [ {t("projects.source_code")} ]
								</a>
							)}
							{project.link && project.link !== "#" && (
								<a
									href={project.link}
									target="_blank"
									rel="noopener noreferrer"
									className="terminal-link inline-flex items-center gap-2 uppercase text-sm font-bold"
								>
									<ExternalLink size={16} /> [ {t("projects.live_demo")} ]
								</a>
							)}
							{project.blogSlug && (
								<Link
									to={`/blog/${project.blogSlug}`}
									className="terminal-link inline-flex items-center gap-2 uppercase text-sm font-bold"
								>
									<BookOpen size={16} /> [ {t("projects.read_article")} ]
								</Link>
							)}
						</div>
					</header>

					{project.image && (
						<div className="mb-8 border border-white/20 overflow-hidden bg-black">
							<img
								src={project.image}
								alt={title}
								loading="lazy"
								className="w-full max-h-[460px] object-cover"
							/>
						</div>
					)}

					{content ? (
						<MarkdownRenderer content={content} />
					) : (
						<div className="prose prose-invert max-w-none">
							<p className="text-lg opacity-80 leading-relaxed">
								{description}
							</p>
						</div>
					)}
				</div>
			</section>

			<div className="mt-20 pt-12 border-t-2 border-white/20 flex justify-between items-center">
				<Link
					to="/projects"
					className="terminal-link uppercase font-bold tracking-widest"
				>
					[ EOF ]
				</Link>
				<button
					type="button"
					onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
					className="terminal-link uppercase font-bold tracking-widest"
				>
					[ TOP ^ ]
				</button>
			</div>
		</div>
	);
};

export default ProjectDetail;
