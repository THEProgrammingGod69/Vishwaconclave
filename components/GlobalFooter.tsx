import Link from "next/link";
import { Twitter, Instagram, Linkedin, Youtube } from "lucide-react";

export function Footer() {
	return (
		<footer className="relative z-50 w-full border-t border-white/10 bg-black/80 backdrop-blur-md text-white/70 py-6 mt-auto">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
				{/* Brand / Copyright */}
				<div className="flex flex-col items-center md:items-start text-sm">
					<div className="font-semibold text-white/90 tracking-wide mb-1 flex items-center gap-2">
						<img src="/images/vc-logo.png" alt="Logo" className="w-6 h-6 rounded" />
						Vishwaconclave
					</div>
					<p>&copy; {new Date().getFullYear()} Vishwakarma Institute of Technology. All rights reserved.</p>
				</div>

				{/* Social Links */}
				<div className="flex items-center space-x-4">
					<a
						href="https://www.instagram.com/vishwaconclave/"
						target="_blank"
						rel="noopener noreferrer"
						className="hover:text-amber-400 transition-colors duration-300"
					>
						<Instagram size={20} />
					</a>
					<a
						href="https://x.com/vishwaconclave"
						target="_blank"
						rel="noopener noreferrer"
						className="hover:text-amber-400 transition-colors duration-300"
					>
						<Twitter size={20} />
					</a>
					<a
						href="https://www.youtube.com/@vishwaconclave1448"
						target="_blank"
						rel="noopener noreferrer"
						className="hover:text-amber-400 transition-colors duration-300"
					>
						<Youtube size={20} />
					</a>
					<a
						href="https://www.linkedin.com/company/vishwaconclave/posts/?feedView=all"
						target="_blank"
						rel="noopener noreferrer"
						className="hover:text-amber-400 transition-colors duration-300"
					>
						<Linkedin size={20} />
					</a>
				</div>
			</div>
		</footer>
	);
}
