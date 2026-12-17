import { Rss, Tag } from "lucide-react";
import type React from "react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import BlogCard from "../components/BlogCard";
import SEO from "../components/SEO";
import TerminalPrompt from "../components/TerminalPrompt";
import { useFetch } from "../hooks/useFetch";
import type { BlogPost } from "../types";
import { getLocalizedLang } from "../utils/blog";

const Blog: React.FC = () => {
	const { t, i18n } = useTranslation();
	const { data: posts, loading } = useFetch<BlogPost[]>("/api/blog");
	const [searchQuery, setSearchQuery] = useState("");
	const [selectedTag, setSelectedTag] = useState<string | null>(null);
	const lang = getLocalizedLang(i18n.language);

	const publishedPosts = (posts || []).filter((p) => !p.isDraft);

	const availableTags = Array.from(
		new Set(
			publishedPosts.flatMap(
				(p) => p.translations?.[lang]?.tags || p.tags || [],
			),
		),
	);

	const filteredPosts = publishedPosts
		.filter((p) => {
			const title = p.translations?.[lang]?.title || p.title;
			const summary = p.translations?.[lang]?.summary || p.summary;
			const tags = p.translations?.[lang]?.tags || p.tags || [];
			const matchesTag = !selectedTag || tags.includes(selectedTag);
			const query = searchQuery.toLowerCase();
			const matchesQuery =
				title.toLowerCase().includes(query) ||
				summary.toLowerCase().includes(query) ||
				tags.some((tag) => tag.toLowerCase().includes(query));
			return matchesTag && matchesQuery;
		})
		.sort(
			(a, b) =>
				new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime(),
		);

	return (
		<div className="space-y-8">
			<SEO title={t("seo.blog_title")} />
			<section>
				<TerminalPrompt path="~/blog">
					<span className="text-white">grep -r ".*" ./articles</span>
				</TerminalPrompt>

				<div className="mb-8 pl-0 sm:pl-4 md:pl-8 space-y-4">
					<div className="flex flex-wrap items-center gap-4">
						<div className="flex items-center gap-2 border-2 border-white/20 p-2 focus-within:border-white transition-colors flex-grow max-w-md">
							<span className="text-white opacity-50">$ grep</span>
							<input
								type="text"
								placeholder={t("blog.search_placeholder")}
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value)}
								className="bg-transparent border-none outline-none flex-grow text-white placeholder:text-white/30"
							/>
						</div>
						<a
							href="/rss.xml"
							target="_blank"
							rel="noopener noreferrer"
							className="terminal-link inline-flex items-center gap-2 border border-white/40 px-3 py-2 text-xs uppercase font-bold hover:bg-white hover:text-black transition-colors"
						>
							<Rss size={14} /> [ {t("blog.rss_feed")} ]
						</a>
					</div>

					{availableTags.length > 0 && (
						<div className="flex flex-wrap gap-2">
							<button
								type="button"
								onClick={() => setSelectedTag(null)}
								className={`text-xs px-2.5 py-1 uppercase font-bold border transition-colors ${
									selectedTag === null
										? "bg-white text-black border-white"
										: "border-white/40 hover:border-white"
								}`}
							>
								[ {t("blog.all_tags")} ]
							</button>
							{availableTags.map((tag) => (
								<button
									key={tag}
									type="button"
									onClick={() =>
										setSelectedTag(selectedTag === tag ? null : tag)
									}
									className={`text-xs px-2.5 py-1 uppercase font-bold border flex items-center gap-1 transition-colors ${
										selectedTag === tag
											? "bg-white text-black border-white"
											: "border-white/40 hover:border-white"
									}`}
								>
									<Tag size={10} /> {tag}
								</button>
							))}
						</div>
					)}
				</div>

				{loading ? (
					<div className="animate-pulse py-10 text-center uppercase">
						{t("common.searching")}
					</div>
				) : filteredPosts.length === 0 ? (
					<div className="py-10 text-center opacity-60 uppercase text-sm">
						{t("blog.no_results")}
					</div>
				) : (
					<div className="mt-8 space-y-8 md:space-y-12 pl-0 sm:pl-4 md:pl-8">
						{filteredPosts.map((post) => (
							<BlogCard key={post.id} post={post} />
						))}
					</div>
				)}
			</section>
		</div>
	);
};

export default Blog;
