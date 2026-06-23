import type React from "react";
import { useState } from "react";
import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

import c from "react-syntax-highlighter/dist/esm/languages/prism/c";
import cpp from "react-syntax-highlighter/dist/esm/languages/prism/cpp";
import python from "react-syntax-highlighter/dist/esm/languages/prism/python";
import typescript from "react-syntax-highlighter/dist/esm/languages/prism/typescript";
import bash from "react-syntax-highlighter/dist/esm/languages/prism/bash";
import json from "react-syntax-highlighter/dist/esm/languages/prism/json";
import vhdl from "react-syntax-highlighter/dist/esm/languages/prism/vhdl";

SyntaxHighlighter.registerLanguage("c", c);
SyntaxHighlighter.registerLanguage("cpp", cpp);
SyntaxHighlighter.registerLanguage("python", python);
SyntaxHighlighter.registerLanguage("typescript", typescript);
SyntaxHighlighter.registerLanguage("bash", bash);
SyntaxHighlighter.registerLanguage("json", json);
SyntaxHighlighter.registerLanguage("vhdl", vhdl);
import { Check, Copy } from "lucide-react";

interface MarkdownRendererProps {
	content: string;
}

const CodeBlock = ({ language, value }: { language: string; value: string }) => {
	const [copied, setCopied] = useState(false);

	const handleCopy = () => {
		navigator.clipboard.writeText(value);
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	};

	return (
		<div className="relative group my-6 border border-white/20">
			<div className="flex justify-between items-center bg-white/10 px-4 py-1 border-b border-white/20">
				<span className="text-xs uppercase font-bold tracking-wider">{language || "text"}</span>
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
	// Simple custom markdown parser that supports code blocks
	const blocks: React.ReactNode[] = [];
	let currentCodeBlock: { language: string; lines: string[] } | null = null;
	const lines = content.split("\n");

	let keyCounter = 0;

	for (let i = 0; i < lines.length; i++) {
		const line = lines[i];

		if (line.trim().startsWith("```")) {
			if (currentCodeBlock !== null) {
				// End of code block
				blocks.push(
					<CodeBlock
						key={`code-${keyCounter++}`}
						language={currentCodeBlock.language}
						value={currentCodeBlock.lines.join("\n")}
					/>
				);
				currentCodeBlock = null;
			} else {
				// Start of code block
				const language = line.trim().slice(3).trim();
				currentCodeBlock = { language, lines: [] };
			}
			continue;
		}

		if (currentCodeBlock !== null) {
			currentCodeBlock.lines.push(line);
			continue;
		}

		// Normal text parsing
		if (line.startsWith("# ")) {
			blocks.push(
				<h1 key={`h1-${keyCounter++}`} className="text-4xl mt-12 mb-6 uppercase tracking-tighter font-black">
					{line.replace("# ", "")}
				</h1>
			);
		} else if (line.startsWith("## ")) {
			blocks.push(
				<h2 key={`h2-${keyCounter++}`} className="text-2xl mt-8 mb-4 uppercase tracking-tighter font-black">
					{line.replace("## ", "")}
				</h2>
			);
		} else if (line.startsWith("### ")) {
			blocks.push(
				<h3 key={`h3-${keyCounter++}`} className="text-xl mt-6 mb-3 font-bold uppercase tracking-tighter">
					{line.replace("### ", "")}
				</h3>
			);
		} else if (line.trim() === "") {
			blocks.push(<br key={`br-${keyCounter++}`} />);
		} else {
            // Very simple bold parsing (**text**)
            const parts = line.split(/(\*\*.*?\*\*)/g);
			blocks.push(
				<p key={`p-${keyCounter++}`} className="mb-4 leading-relaxed text-lg opacity-90">
					{parts.map((part, idx) => {
                        if (part.startsWith("**") && part.endsWith("**")) {
                            return <strong key={idx} className="text-white bg-white/10 px-1">{part.slice(2, -2)}</strong>;
                        }
                        return part;
                    })}
				</p>
			);
		}
	}

	return (
		<div className="prose prose-invert max-w-none">
			{blocks}
		</div>
	);
};

export default MarkdownRenderer;
