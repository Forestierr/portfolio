import {
	ArrowLeft,
	Calendar,
	Clock,
	ExternalLink,
	FolderGit2,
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
import type { BlogPost as BlogPostType } from "../types";
import { calculateReadTime, getLocalizedLang } from "../utils/blog";

const BlogPost: React.FC = () => {
	const { t, i18n } = useTranslation();
	const { slug } = useParams<{ slug: string }>();
	const { data: post, loading } = useFetch<BlogPostType>(`/api/blog/${slug}`);

	if (loading) {
		return (
			<div className="animate-pulse py-20 text-center uppercase font-mono">
				{t("common.loading")}
			</div>
		);
	}

	if (!post) {
		return <Navigate to="/blog" replace />;
	}

	const lang = getLocalizedLang(i18n.language);
	const title = post.translations?.[lang]?.title || post.title;
	const summary = post.translations?.[lang]?.summary || post.summary;
	const content = post.translations?.[lang]?.content || post.content;
	const tags = post.translations?.[lang]?.tags || post.tags || [];
	const readTime = content ? calculateReadTime(content) : post.readTime;
	const firstImage = content.match(/!\[[^\]]*\]\(([^)]+)\)/)?.[1];
	const hasRelatedLinks = !!(post.projectId || post.repo || post.liveUrl);

	return (
		<div className="space-y-8 pb-20">
			<SEO title={title} description={summary} image={firstImage} article />
			<Link
				to="/blog"
				className="terminal-link inline-flex items-center gap-2 mb-4 uppercase text-sm font-bold"
			>
				<ArrowLeft size={16} /> [ {t("common.back")} ]
			</Link>

			<section>
				<TerminalPrompt path={`~/blog/${post.slug}`}>
					<span className="text-white">cat article.md</span>
				</TerminalPrompt>

				<div className="mt-8 pl-0 sm:pl-4 md:pl-8">
					<header className="mb-8 md:mb-12 border-b-2 border-white/20 pb-8 space-y-4">
						<h1 className="text-2xl sm:text-3xl md:text-5xl font-black uppercase tracking-tighter mb-4 leading-tight">
							{title}
						</h1>

						<div className="flex flex-wrap gap-4 md:gap-6 text-xs opacity-60">
							<div className="flex items-center gap-2">
								<Calendar size={16} /> {post.date}
							</div>
							<div className="flex items-center gap-2">
								<Clock size={16} /> {readTime}
							</div>
						</div>

						{tags.length > 0 && (
							<div className="flex flex-wrap gap-2">
								{tags.map((tag) => (
									<span
										key={tag}
										className="text-xs border border-current px-2 py-0.5 flex items-center gap-1 uppercase"
									>
										<Tag size={10} /> {tag}
									</span>
								))}
							</div>
						)}

						{hasRelatedLinks && (
							<div className="flex flex-wrap gap-4 pt-2">
								{post.projectId && (
									<Link
										to={`/projects/${post.projectId}`}
										className="terminal-link inline-flex items-center gap-2 uppercase text-sm font-bold"
									>
										<FolderGit2 size={16} /> [ {t("blog.related_project")} ]
									</Link>
								)}
								{post.repo && (
									<a
										href={post.repo}
										target="_blank"
										rel="noopener noreferrer"
										className="terminal-link inline-flex items-center gap-2 uppercase text-sm font-bold"
									>
										<Github size={16} /> [ {t("blog.source_code")} ]
									</a>
								)}
								{post.liveUrl && (
									<a
										href={post.liveUrl}
										target="_blank"
										rel="noopener noreferrer"
										className="terminal-link inline-flex items-center gap-2 uppercase text-sm font-bold"
									>
										<ExternalLink size={16} /> [ {t("blog.live_site")} ]
									</a>
								)}
							</div>
						)}
					</header>

					<MarkdownRenderer content={content} />
				</div>
			</section>

			<div className="mt-20 pt-12 border-t-2 border-white/20 flex justify-between items-center">
				<Link
					to="/blog"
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

export default BlogPost;
