import {
	GitBranch as Github,
	Languages,
	Link as Linkedin,
	Mail,
	Menu,
	Terminal,
	X,
} from "lucide-react";
import type React from "react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";

interface LayoutProps {
	children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
	const { t, i18n } = useTranslation();
	const location = useLocation();
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const currentPath = location.pathname === "/" ? "~" : `~${location.pathname}`;
	const now = new Date();
	const terminalVersion = `${String(now.getDate()).padStart(2, "0")}.${String(now.getMonth() + 1).padStart(2, "0")}.${now.getFullYear()}`;

	const toggleLanguage = () => {
		i18n.changeLanguage(i18n.language === "fr" ? "en" : "fr");
	};

	const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
	const closeMenu = () => setIsMenuOpen(false);

	const navLinks = [
		{ to: "/", label: t("nav.home") },
		{ to: "/projects", label: t("nav.projects") },
		{ to: "/blog", label: t("nav.blog") },
		{ to: "/terminal", label: t("nav.terminal") },
		{ to: "/contact", label: t("nav.contact") || "[Contact]" },
	];

	return (
		<div className="min-h-screen bg-black text-white p-4 md:p-8 font-mono flex flex-col">
			{/* Terminal Header Bar */}
			<header className="border-2 border-white p-2 mb-8 sticky top-4 bg-black z-30">
				<div className="flex justify-between items-center">
					<div className="flex items-center gap-2">
						<Terminal size={20} />
						<span className="font-bold hidden sm:inline">
							DEV_TERMINAL v{terminalVersion}
						</span>
						<span className="text-gray-400">|</span>
						<span className="animate-pulse">●</span>
					</div>

					{/* Desktop Navigation */}
					<nav className="hidden md:flex gap-4 items-center">
						{navLinks.map((link) => (
							<Link
								key={link.to}
								to={link.to}
								className={`terminal-link ${
									location.pathname === link.to ||
									(link.to !== "/" && location.pathname.startsWith(link.to))
										? "bg-white text-black"
										: ""
								}`}
							>
								{link.label}
							</Link>
						))}
						<button
							type="button"
							onClick={toggleLanguage}
							className="terminal-link flex items-center gap-1 uppercase font-bold text-xs ml-2 border border-white px-1 hover:bg-white hover:text-black"
						>
							<Languages size={14} /> {i18n.language}
						</button>
					</nav>

					{/* Mobile Menu Button */}
					<div className="flex md:hidden items-center gap-3">
						<button
							type="button"
							onClick={toggleLanguage}
							className="terminal-link flex items-center gap-1 uppercase font-bold text-xs border border-white px-1"
						>
							<Languages size={14} /> {i18n.language}
						</button>
						<button
							type="button"
							onClick={toggleMenu}
							className="terminal-link p-1 border-2 border-white"
						>
							{isMenuOpen ? <X size={20} /> : <Menu size={20} />}
						</button>
					</div>
				</div>

				{/* Mobile Navigation Dropdown */}
				{isMenuOpen && (
					<nav className="flex flex-col gap-2 mt-4 pt-4 border-t-2 border-white md:hidden animate-in slide-in-from-top duration-200">
						{navLinks.map((link) => (
							<Link
								key={link.to}
								to={link.to}
								onClick={closeMenu}
								className={`terminal-link text-lg py-2 ${
									location.pathname === link.to ||
									(link.to !== "/" && location.pathname.startsWith(link.to))
										? "bg-white text-black"
										: ""
								}`}
							>
								{link.label}
							</Link>
						))}
					</nav>
				)}
			</header>

			{/* Main Content Area */}
			<main className="flex-grow max-w-5xl mx-auto w-full border-x-0 md:border-x-2 border-white px-2 sm:px-4 md:px-12 py-8 relative">
				<div className="absolute top-0 right-4 text-[10px] sm:text-xs text-gray-500 py-2">
					LOC: {currentPath}
				</div>
				{children}
			</main>

			{/* Terminal Footer */}
			<footer className="mt-12 border-2 border-white p-4 flex flex-col md:flex-row justify-between items-center gap-4">
				<div className="text-sm">
					© {new Date().getFullYear()} - ROOB@PORTFOLIO ~ BUILD_SUCCESSFUL
				</div>
				<div className="flex gap-6">
					<a
						href="https://github.com/Forestierr"
						target="_blank"
						rel="noopener noreferrer"
						className="terminal-link flex items-center gap-2"
					>
						<Github size={18} /> GitHub
					</a>
					<a
						href="https://linkedin.com/in/Forestierr"
						target="_blank"
						rel="noopener noreferrer"
						className="terminal-link flex items-center gap-2"
					>
						<Linkedin size={18} /> LinkedIn
					</a>
					<a
						href="mailto:robinforestier1407@gmail.com"
						className="terminal-link flex items-center gap-2"
					>
						<Mail size={18} /> Email
					</a>
				</div>
			</footer>

			{/* Retro Scanline Effect */}
			<div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"></div>
		</div>
	);
};

export default Layout;
