import Link from 'next/link';

export default function NotFound() {
	return (
		<div className="relative w-full h-screen bg-black overflow-hidden flex flex-col items-center justify-center text-white">
			<h1 className="text-6xl text-yellow-500 font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>404</h1>
			<p className="text-xl mb-8 tracking-widest">Page Not Found</p>
			<Link href="/" className="px-6 py-3 border border-yellow-500 text-yellow-400 hover:bg-yellow-500 hover:text-black transition-colors rounded">
				Return Home
			</Link>
		</div>
	);
}
