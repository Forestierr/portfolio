import type React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import SkillCard from "../components/SkillCard";
import TerminalPrompt from "../components/TerminalPrompt";

const Home: React.FC = () => {
	const { t } = useTranslation();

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

			<section className="text-center py-12 border-t-2 border-white/10">
				<p className="text-gray-500 italic">{t("home.quote")}</p>
			</section>
		</div>
	);
};

export default Home;
