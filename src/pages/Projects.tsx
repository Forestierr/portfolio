import type React from "react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import ProjectCard from "../components/ProjectCard";
import SEO from "../components/SEO";
import TerminalPrompt from "../components/TerminalPrompt";
import { useFetch } from "../hooks/useFetch";
import type { Project } from "../types";
import { getLocalizedLang } from "../utils/blog";

const Projects: React.FC = () => {
	const { t, i18n } = useTranslation();
	const { data: projectList, loading } = useFetch<Project[]>("/api/projects");
	const [searchQuery, setSearchQuery] = useState("");
	const lang = getLocalizedLang(i18n.language);

	const filteredProjects = (projectList || [])
		.filter((p) => !p.isDraft)
		.map((p) => ({
			...p,
			title: p.translations?.[lang]?.title || p.title,
			description: p.translations?.[lang]?.description || p.description,
			tags: p.translations?.[lang]?.tags || p.tags,
		}))
		.filter((p) => {
			const query = searchQuery.toLowerCase();
			return (
				p.title.toLowerCase().includes(query) ||
				p.description.toLowerCase().includes(query) ||
				p.tags.some((tag) => tag.toLowerCase().includes(query))
			);
		})
		.sort(
			(a, b) =>
				new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime(),
		);

	return (
		<div className="space-y-8">
			<SEO title={t("seo.projects_title")} />
			<section>
				<TerminalPrompt path="~/projects">
					<span className="text-white">ls -la ./showcase</span>
				</TerminalPrompt>

				<div className="mb-8 pl-0 sm:pl-4 md:pl-8">
					<div className="flex items-center gap-2 border-2 border-white/20 p-2 focus-within:border-white transition-colors max-w-md">
						<span className="text-white opacity-50">$ grep</span>
						<input
							type="text"
							placeholder={t("projects.filter_placeholder")}
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							className="bg-transparent border-none outline-none flex-grow text-white placeholder:text-white/30"
						/>
					</div>
				</div>

				{loading ? (
					<div className="animate-pulse py-10 text-center uppercase">
						{t("common.loading")}
					</div>
				) : filteredProjects.length === 0 ? (
					<div className="py-10 text-center opacity-60 uppercase text-sm">
						{t("projects.no_results")}
					</div>
				) : (
					<div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
						{filteredProjects.map((project) => (
							<ProjectCard key={project.id} project={project} />
						))}
					</div>
				)}
			</section>

			<section className="border-2 border-white border-dashed p-8 text-center mt-12">
				<p className="text-lg opacity-60 italic">
					{t("projects.more_indexing")}
				</p>
				<a
					href="https://github.com/Forestierr"
					target="_blank"
					rel="noopener noreferrer"
					className="inline-block mt-4 terminal-link uppercase font-bold"
				>
					{t("projects.view_all_github")}
				</a>
			</section>
		</div>
	);
};

export default Projects;
