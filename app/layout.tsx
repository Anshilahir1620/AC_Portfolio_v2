import "@fontsource-variable/manrope/index.css";
import "./style.css";
import { name, url } from "./data";
const title = `${name} | Full-Stack Developer & AI Enthusiast`;
const description =
	"Explore Anshil Chotara’s Python APIs, full-stack applications and AI projects, from PDF-based quizzes to grocery checkout.";
export const metadata = {
	metadataBase: new URL(url),
	title,
	description,
	openGraph: { title, description, images: ["/share.jpg"] },
	twitter: {
		card: "summary_large_image",
		title,
		description,
		images: ["/share.jpg"],
	},
};
export default function Layout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<body>{children}</body>
		</html>
	);
}
