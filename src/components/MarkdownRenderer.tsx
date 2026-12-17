import { Check, Copy, ExternalLink } from "lucide-react";
import type React from "react";
import { useState } from "react";
import type { Components } from "react-markdown";
import ReactMarkdown from "react-markdown";
import { Link } from "react-router-dom";
import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import bash from "react-syntax-highlighter/dist/esm/languages/prism/bash";
import c from "react-syntax-highlighter/dist/esm/languages/prism/c";
import cpp from "react-syntax-highlighter/dist/esm/languages/prism/cpp";
import json from "react-syntax-highlighter/dist/esm/languages/prism/json";
import markdown from "react-syntax-highlighter/dist/esm/languages/prism/markdown";
import python from "react-syntax-highlighter/dist/esm/languages/prism/python";
import rust from "react-syntax-highlighter/dist/esm/languages/prism/rust";
import tsx from "react-syntax-highlighter/dist/esm/languages/prism/tsx";
import typescript from "react-syntax-highlighter/dist/esm/languages/prism/typescript";
import vhdl from "react-syntax-highlighter/dist/esm/languages/prism/vhdl";
import yaml from "react-syntax-highlighter/dist/esm/languages/prism/yaml";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import remarkGfm from "remark-gfm";

SyntaxHighlighter.registerLanguage("c", c);
SyntaxHighlighter.registerLanguage("cpp", cpp);
SyntaxHighlighter.registerLanguage("python", python);
SyntaxHighlighter.registerLanguage("typescript", typescript);
SyntaxHighlighter.registerLanguage("tsx", tsx);
SyntaxHighlighter.registerLanguage("rust", rust);
SyntaxHighlighter.registerLanguage("markdown", markdown);
SyntaxHighlighter.registerLanguage("yaml", yaml);
SyntaxHighlighter.registerLanguage("bash", bash);
SyntaxHighlighter.registerLanguage("json", json);
SyntaxHighlighter.registerLanguage("vhdl", vhdl);

interface MarkdownRendererProps {
	content: string;
}

const CodeBlock = ({
	language,
	value,
}: {
	language: string;
	value: string;
}) => {
	const [copied, setCopied] = useState(false);

	const handleCopy = () => {
		navigator.clipboard.writeText(value);
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	};

	return (
		<div className="relative group my-6 border border-white/20">
			<div className="flex justify-between items-center bg-white/10 px-4 py-1 border-b border-white/20">
				<span className="text-xs uppercase font-bold tracking-wider">
					{language || "text"}
				</span>
				<button
					onClick={handleCopy}
					className="p-1 hover:bg-white/20 transition-colors flex items-center gap-2 text-xs uppercase"
					aria-label="Copy code"
				>
					{copied ? (
						<>
							<Check size={14} /> COPIED
						</>
					) : (
						<>
							<Copy size={14} /> COPY
						</>
					)}
				</button>
			</div>
			<div className="text-sm">
				<SyntaxHighlighter
					language={language}
					style={vscDarkPlus}
					customStyle={{
						margin: 0,
						padding: "1rem",
						background: "transparent",
						fontSize: "0.85rem",
					}}
				>
					{value}
				</SyntaxHighlighter>
			</div>
		</div>
	);
};

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
	const components: Components = {
		// Headings (render h1 inside Markdown as h2 to avoid duplicate <h1> on pages)
		h1: ({ children }) => (
			<h2 className="text-3xl mt-10 mb-5 uppercase tracking-tighter font-black">
				{children}
			</h2>
		),
		h2: ({ children }) => (
			<h2 className="text-2xl mt-8 mb-4 uppercase tracking-tighter font-black">
				{children}
			</h2>
		),
		h3: ({ children }) => (
			<h3 className="text-xl mt-6 mb-3 font-bold uppercase tracking-tighter">
				{children}
			</h3>
		),

		// Paragraph
		p: ({ children }) => (
			<p className="mb-4 leading-relaxed text-lg opacity-90">{children}</p>
		),

		// Links — internal routes use React Router; external links open in a new tab
		a: ({ href, children }) =>
			href?.startsWith("/") ? (
				<Link
					to={href}
					className="terminal-link underline underline-offset-4 hover:opacity-80"
				>
					{children}
				</Link>
			) : (
				<a
					href={href}
					target="_blank"
					rel="noopener noreferrer"
					className="terminal-link inline-flex items-center gap-1 underline underline-offset-4 hover:opacity-80"
				>
					{children}
					<ExternalLink size={12} className="inline shrink-0" />
				</a>
			),

		// Bold & italic
		strong: ({ children }) => (
			<strong className="text-white bg-white/10 px-1">{children}</strong>
		),
		em: ({ children }) => <em className="italic opacity-80">{children}</em>,

		// Unordered list
		ul: ({ children }) => (
			<ul className="list-none mb-4 space-y-1 pl-4">{children}</ul>
		),
		// Ordered list
		ol: ({ children }) => (
			<ol className="list-decimal list-inside mb-4 space-y-1 pl-4">
				{children}
			</ol>
		),
		li: ({ children }) => (
			<li className="flex items-start gap-2 leading-relaxed opacity-90">
				<span className="text-white/50 shrink-0">›</span>
				<span>{children}</span>
			</li>
		),

		// Blockquote
		blockquote: ({ children }) => (
			<blockquote className="border-l-4 border-white/40 pl-4 my-4 italic opacity-70">
				{children}
			</blockquote>
		),

		// Inline code
		code: ({ children, className }) => {
			// Block code is handled by the `pre` renderer below
			const isInline = !className;
			if (isInline) {
				return (
					<code className="bg-white/10 text-white px-1.5 py-0.5 font-mono text-sm rounded-none border border-white/20">
						{children}
					</code>
				);
			}
			return <code className={className}>{children}</code>;
		},

		// Code block (fenced)
		pre: ({ children }) => {
			// Extract language and value from the nested <code> element
			const child = children as React.ReactElement<{
				className?: string;
				children?: string;
			}>;
			const className = child?.props?.className || "";
			const language = className.replace("language-", "") || "text";
			const value = String(child?.props?.children || "").replace(/\n$/, "");
			return <CodeBlock language={language} value={value} />;
		},

		// Horizontal rule
		hr: () => <hr className="border-white/20 my-8" />,

		// Tables (GFM)
		table: ({ children }) => (
			<div className="overflow-x-auto my-6">
				<table className="w-full border-collapse border border-white/20 text-sm">
					{children}
				</table>
			</div>
		),
		thead: ({ children }) => <thead className="bg-white/10">{children}</thead>,
		tr: ({ children }) => (
			<tr className="border-b border-white/20">{children}</tr>
		),
		th: ({ children }) => (
			<th className="px-4 py-2 text-left font-bold uppercase tracking-wider border-r border-white/20 last:border-r-0">
				{children}
			</th>
		),
		td: ({ children }) => (
			<td className="px-4 py-2 border-r border-white/20 last:border-r-0 opacity-90">
				{children}
			</td>
		),

		// Images
		img: ({ src, alt }) => (
			<img
				src={src}
				alt={alt}
				loading="lazy"
				className="max-w-full my-6 border border-white/20"
			/>
		),
	};

	return (
		<div className="prose prose-invert max-w-none">
			<ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
				{content}
			</ReactMarkdown>
		</div>
	);
};

export default MarkdownRenderer;
