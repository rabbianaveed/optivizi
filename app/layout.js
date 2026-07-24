import ScrollAnimation from "./components/AnimateWrapper";
//import DebugAnimator from "./components/Debug"
import './globals.css'

import Navbar from "./layouts/navbar";
import FooterSection from "./layouts/footer";

export const metadata = {
	title: "OptivizL - Your Vision Our Solution",
	description: "Modern web application with HeroUI",
};

export default function RootLayout({ children }) {
	return (
		<html lang="en">
			<head>
				<script src="https://cdn.tailwindcss.com"></script>
				  
				<link
  href="https://fonts.googleapis.com/css2?family=Inter+Tight&display=swap"
  rel="stylesheet"
/>

				<link href="https://fonts.googleapis.com/css2?family=Ivy+Journal&display=swap" rel="stylesheet"/>

			</head>
			<body className="min-h-screen bg-neutral-100 overflow-x-hidden">
				<Navbar className="border-2 " />
				<main className="min-h-screen border  border-transparent ">
				
					{children}
				</main>
				<FooterSection />
			</body>
		</html>
	);
}

