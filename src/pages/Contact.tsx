import type React from "react";
import { Mail, GitBranch as Github, Link as Linkedin } from "lucide-react";
import { useTranslation } from "react-i18next";
import SEO from "../components/SEO";
import TerminalPrompt from "../components/TerminalPrompt";

const Contact: React.FC = () => {
	const { t } = useTranslation();

	return (
		<div className="space-y-12 animate-in fade-in duration-500">
			<SEO title={t("nav.contact") || "Contact"} />
			
			<section>
				<TerminalPrompt path="~">
					<span className="text-white">{t("contact.cmd")}</span>
				</TerminalPrompt>
				
				<div className="border-l-0 sm:border-l-2 border-white/20 pl-0 sm:pl-4 md:pl-8 mt-4 space-y-6">
					<p className="text-base sm:text-lg opacity-80 max-w-2xl leading-relaxed">
						{t("contact.intro")}
					</p>

					<div className="flex flex-col gap-4 mt-8">
						<a 
							href="mailto:robinforestier1407@gmail.com"
							className="flex items-center gap-4 text-base sm:text-lg hover:text-black hover:bg-white p-3 transition-colors border border-white/20 hover:border-white w-full sm:w-fit"
						>
							<Mail size={24} />
							<span>robinforestier1407@gmail.com</span>
						</a>
						
						<a 
							href="https://github.com/Forestierr"
							target="_blank"
							rel="noopener noreferrer"
							className="flex items-center gap-4 text-base sm:text-lg hover:text-black hover:bg-white p-3 transition-colors border border-white/20 hover:border-white w-full sm:w-fit"
						>
							<Github size={24} />
							<span>github.com/Forestierr</span>
						</a>
						
						<a 
							href="https://linkedin.com/in/Forestierr"
							target="_blank"
							rel="noopener noreferrer"
							className="flex items-center gap-4 text-base sm:text-lg hover:text-black hover:bg-white p-3 transition-colors border border-white/20 hover:border-white w-full sm:w-fit"
						>
							<Linkedin size={24} />
							<span>linkedin.com/in/Forestierr</span>
						</a>
					</div>
				</div>
			</section>
		</div>
	);
};

export default Contact;
