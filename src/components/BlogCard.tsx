import { Calendar, Clock, Tag } from "lucide-react";
import type React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import type { BlogPost } from "../types";
import { calculateReadTime, getLocalizedLang } from "../utils/blog";

interface BlogCardProps {
	post: BlogPost;
}

const BlogCard: React.FC<BlogCardProps> = ({ post }) => {
	const { t, i18n } = useTranslation();
	const lang = getLocalizedLang(i18n.language);
	const title = post.translations?.[lang]?.title || post.title;
	const summary = post.translations?.[lang]?.summary || post.summary;
	const content = post.translations?.[lang]?.content || post.content;
	const tags = post.translations?.[lang]?.tags || post.tags || [];
	const readTime = content ? calculateReadTime(content) : post.readTime;

	return (
		<article className="group">
			<Link to={`/blog/${post.slug}`} className="block space-y-3">
				<div className="flex flex-wrap items-center gap-2 md:gap-4 text-xs opacity-60 group-hover:opacity-100">
					<div className="flex items-center gap-1">
						<Calendar size={14} /> {post.date}
					</div>
					<div className="hidden md:block">|</div>
					<div className="flex items-center gap-1">
						<Clock size={14} /> {readTime}
					</div>
					{tags.length > 0 && (
						<>
							<div className="hidden md:block">|</div>
							<div className="flex flex-wrap gap-2">
								{tags.map((tag) => (
									<span
										key={tag}
										className="border border-current px-2 py-0.5 flex items-center gap-1 uppercase"
									>
										<Tag size={10} /> {tag}
									</span>
								))}
							</div>
						</>
					)}
				</div>

				<h2 className="text-2xl font-bold uppercase tracking-tight group-hover:bg-white group-hover:text-black inline-block transition-colors">
					{title}
				</h2>

				<p className="opacity-80 max-w-3xl line-clamp-2">{summary}</p>

				<div className="text-sm font-bold uppercase tracking-widest pt-2">
					[ {t("common.read_more")} {">"} ]
				</div>
			</Link>
		</article>
	);
};

export default BlogCard;
