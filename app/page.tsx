import Image from "next/image";
import {
	ArrowDown,
	ArrowUp,
	ArrowUpRight,
	Download,
	Mail,
	MapPin,
	Plus,
} from "lucide-react";
import {
	Header,
	Toolkit,
	CopyMail,
	Certificate,
	ScrollMotion,
	Intro,
} from "../components/Controls";
import { Scene } from "../components/Scene";
import {
	education,
	email,
	location,
	github,
	linkedin,
	name,
	projects,
	url,
} from "./data";

function Social() {
	return (
		<div className="social">
			<a href={github}>
				GitHub <ArrowUpRight />
			</a>
			<a href={linkedin}>
				LinkedIn <ArrowUpRight />
			</a>
		</div>
	);
}
function Resume() {
	return (
		<a className="btn" download="Anshil-Chotara.pdf" href="/resume.pdf">
			Download Resume <Download size={17} />
		</a>
	);
}
function Label({ children }: { children: string }) {
	return <div className="label mono">{children}</div>;
}
export default function Portfolio() {
	return (
		<>
			<script type="application/ld+json">
				{JSON.stringify({
					"@context": "https://schema.org",
					"@type": "Person",
					name,
					url,
					sameAs: [github, linkedin],
					jobTitle: "Full-Stack Developer",
					email,
				})}
			</script>
			<a className="skip" href="#main">
				Skip navigation
			</a>
			<Header />
			<ScrollMotion />
			<Intro />
			<main id="main">
				<section id="home">
					<div className="wrap hero">
						<div className="intro">
							<Label>Available for work</Label>
							<h1>
								Anshil
								<br />
								Chotara<span>.</span>
							</h1>
							<div className="role">Full-stack developer</div>
							<p>
								I build web apps with Python, FastAPI and Next.js. I’m exploring
								AI through projects that turn study notes into quizzes.
							</p>
							<div className="actions">
								<a className="btn filled" href="#projects">
									View my work <ArrowDown size={18} />
								</a>
								<Resume />
							</div>
						</div>
						<div className="model">
							<Scene />
							<span className="mono">
								AC–01 &nbsp; / &nbsp; MOVE YOUR POINTER
							</span>
						</div>
						<div className="rail">
							<Social />
							<a href="#about" className="mono scroll">
								<ArrowDown size={15} /> Scroll to explore
							</a>
							<a href="#contact">
								Contact me <ArrowUpRight />
							</a>
						</div>
					</div>
				</section>
				<section className="wrap split" id="about">
					<div className="portrait">
						<Image
							src="/anshil.webp"
							alt="Anshil Chotara outdoors in a blue shirt"
							width={1086}
							height={1448}
						/>
					</div>
					<div>
						<Label>01 / About me</Label>
						<h2>
							From APIs to AI<span>.</span>
						</h2>
						<p>
							My favorite part of building a product is following a click all
							the way to the database. At W3Nuts, I did that for a grocery
							store, connecting a Next.js storefront to Python APIs and MySQL.
						</p>
						<p>
							Now I’m interested in what happens when an app needs to understand
							a document. Building MCQ Agent taught me how much the quality of a
							question depends on which passages the model sees.
						</p>
						<p className="flex items-center gap-2">
							<MapPin size={18} />
							{location}
						</p>
					</div>
				</section>
				<section className="wrap" id="skills">
					<Label>02 / Skills</Label>
					<h2>
						My toolkit<span>.</span>
					</h2>
					<Toolkit />
				</section>
				<section className="wrap" id="projects">
					<Label>03 / Projects</Label>
					<h2>
						Selected work<span>.</span>
					</h2>
					{projects.map((p, i) => (
						<article key={p.slug} id={p.slug}>
							<a
								className="shot"
								href={`/${p.slug}.webp`}
								aria-label={`Enlarge ${p.title} screenshot`}
							>
								<Image
									width={1440}
									height={950}
									src={`/${p.slug}.webp`}
									alt={p.title + (i === 1 ? " sign-in screen" : " home screen")}
								/>
							</a>
							<div>
								<div className="mono">
									0{i + 1} / {p.category}
								</div>
								<h3>{p.title}</h3>
								<p>{p.intro}</p>
								<div className="stack">{p.tech}</div>
								<details>
									<summary>
										How I built it <Plus size={18} />
									</summary>
									<p>{p.body}</p>
									<p>{p.flow}</p>
								</details>
								<div className="actions">
									<a href={`https://${p.slug}.vercel.app/`}>
										Live demo <ArrowUpRight />
									</a>
									<a href={`${github}/${p.repo}`}>
										{p.client ? "API" : "GitHub"} <ArrowUpRight />
									</a>
									{p.client && (
										<a href={`${github}/${p.client}`}>
											Frontend <ArrowUpRight />
										</a>
									)}
								</div>
							</div>
						</article>
					))}
				</section>
				<section id="experience" className="wrap">
					<Label>04 / Background</Label>
					<h2>
						Experience<span>.</span>
					</h2>
					<div className="row">
						<div className="mono">Jul – Oct 2025</div>
						<div>
							<h3>Full Stack Developer Intern</h3>
							<b>W3Nuts · Rajkot, Gujarat</b>
							<p>
								I built REST endpoints to create, read, update and delete
								grocery catalog data in Ekomart. Connecting FastAPI to Next.js
								and MySQL taught me to trace a request through the UI, API and
								database when something went wrong.
							</p>
						</div>
					</div>
					<h3 className="sub">Education</h3>
					{education.map(([dates, title, grade]) => (
						<div className="row" key={dates}>
							<div className="mono">{dates}</div>
							<div>
								<h4>{title}</h4>
								<p>Darshan University · {grade}</p>
							</div>
						</div>
					))}
					<div className="row">
						<div className="mono">Certificate / 10 Jul 2026</div>
						<div>
							<h4>Full Stack Generative and Agentic AI with Python</h4>
							<p>Udemy · Hitesh Choudhary &amp; Piyush Garg · 32.5 hours</p>
							<Certificate />　
							<a href="https://ude.my/UC-802eda8e-e789-41d1-9649-11dc39e9ec7d">
								Credential ↗
							</a>
						</div>
					</div>
					<div className="row">
						<div className="mono">Currently learning</div>
						<div>
							<h4>How can I tell if a quiz is faithful to its source?</h4>
							<p>
								I’m exploring retrieval quality and LLM evaluation so I can
								check whether a generated answer is supported by the original
								passage.
							</p>
						</div>
					</div>
				</section>
				<section id="contact">
					<div className="wrap">
						<Label>05 / Contact</Label>
						<h2>
							Let’s talk<span>.</span>
						</h2>
						<p>
							I’m based in {location}, and open to full-stack, Python backend
							and applied AI roles.
						</p>
						<a className="mail" href={`mailto:${email}`}>
							<Mail />
							{email}
							<ArrowUpRight />
						</a>
						<div className="actions">
							<CopyMail />
							<Resume />
						</div>
					</div>
				</section>
			</main>
			<footer className="wrap">
				<span>
					© {new Date().getFullYear()} {name}
				</span>
				<Social />
				<a href="#home">
					Back to top <ArrowUp size={16} />
				</a>
			</footer>
		</>
	);
}
