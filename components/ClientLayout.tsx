"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { FilmRoll } from "./FilmRoll";
import { Navbar } from "./navigation";
import IntroVideo from "./IntroVideo";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
	const [showIntro, setShowIntro] = useState(true);
	const pathname = usePathname();

	const images = ["/images/NG.jpeg", "/images/GL.png", "/images/PP.png", "/images/GM.jpg", "/images/AIM.png", "/images/DA.png", "/images/KK.JPG"];

	useEffect(() => {
		const hasSeen = sessionStorage.getItem("introPlayed");
		if (hasSeen) setShowIntro(false);
	}, []);

	const handleFinish = () => {
		setShowIntro(false);
		sessionStorage.setItem("introPlayed", "true");
	};

	if (showIntro) {
		return <IntroVideo onFinish={handleFinish} />;
	}

	const isHome = pathname === "/";

	return (
		<div className="relative w-full h-screen bg-black overflow-hidden">
			{/* Navigation Bar */}
			<Navbar />

			{/* Film roll - centered behind text */}
			<motion.div
				className="absolute top-1/2 left-0 right-0 -translate-y-1/2 w-full z-10 opacity-95 mt-3 pointer-events-none"
				animate={{ x: !isHome ? "100%" : 0 }}
				transition={{ duration: 1.5, ease: "easeInOut" }}
			>
				<FilmRoll images={images} direction="left" />
			</motion.div>

			{/* Central text */}
			<motion.div
				className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none"
				animate={{ x: !isHome ? "100%" : 0 }}
				transition={{ duration: 1.5, ease: "easeInOut" }}
			>
				<div className="relative text-center pointer-events-auto">
					<div className="absolute inset-0 blur-3xl">
						<h1
							className="text-4xl sm:text-6xl md:text-8xl lg:text-[120px] tracking-wider text-yellow-400 opacity-80 px-4"
							style={{ fontFamily: "'Playfair Display', serif" }}
						>
							VISHWACONCLAVE
						</h1>
					</div>
					<h1
						className="relative text-yellow-400 drop-shadow-2xl brightness-110 px-4"
						style={{
							fontFamily: "'Playfair Display', serif",
							textShadow:
								"0 0 60px rgba(250, 204, 21, 0.9), 0 0 100px rgba(250, 204, 21, 0.5), 0 0 140px rgba(250, 204, 21, 0.3), 0 6px 16px rgba(0, 0, 0, 0.9)",
							fontSize: "clamp(2rem, 8vw, 7rem)", // responsive font size
							lineHeight: "1.1",
						}}
					>
						VISHWACONCLAVE
					</h1>
					<p
						className="relative text-white tracking-[0.3em] uppercase -mt-0 brightness-110 px-2 sm:px-4"
						style={{
							fontFamily: "Algerian, serif",
							textShadow:
								"0 0 30px rgba(255, 255, 255, 0.8), 0 0 50px rgba(255, 255, 255, 0.4), 0 4px 12px rgba(0, 0, 0, 0.9)",
							fontSize: "clamp(0.8rem, 4vw, 2.5rem)",
						}}
					>
						Thought Begins Here
					</p>
				</div>
			</motion.div>

			{/* Pages Layer */}
			<AnimatePresence mode="wait">
				<motion.div
					key={pathname}
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.5 }}
					className="absolute inset-0 z-40 pointer-events-none"
				>
					{/* We make wrapper pointer-events-none to let touches pass to Central Text if on home. Then child can be auto. */}
					<div className="w-full h-full pointer-events-auto flex flex-col">
						{children}
					</div>
				</motion.div>
			</AnimatePresence>
		</div>
	);
}
