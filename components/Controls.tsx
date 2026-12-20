"use client";
import { useEffect, useRef, useState } from "react";
import {
	ArrowDownToLine,
	X,
	Copy,
	Check,
	CodeXml,
	Database,
	BrainCircuit,
	Server,
	ArrowUpRight,
} from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import Snowfall from "./Snowfall";
import Chat from "./Chat";
import Image from "next/image";
import { email, nav, skills, projects } from "../app/data";
export function Header() {
	const [open, toggle] = useState(false),
		[active, set] = useState("Home");
	const menu = useRef<HTMLButtonElement>(null);
	useEffect(() => {
		const update = () =>
			set(
				window.innerHeight + scrollY >= document.body.scrollHeight - 3
					? "Contact"
					: nav
							.filter(
								(n) =>
									(document
										.getElementById(n.toLowerCase())
										?.getBoundingClientRect().top ?? Infinity) <
									innerHeight * 0.38,
							)
							.pop() || "Home",
			);
		const dismiss = (e: Event) => {
			if (
				e.target instanceof Node &&
				!menu.current?.contains(e.target) &&
				!document.getElementById("navigation")?.contains(e.target)
			)
				toggle(false);
		};
		document.addEventListener("pointerdown", dismiss);
		document.addEventListener("focusin", dismiss);
		const handleEscape = (e: KeyboardEvent) => {
			if (
				e.key === "Escape" &&
				menu.current?.getAttribute("aria-expanded") === "true"
			) {
				toggle(false);
				menu.current?.focus();
			}
		};
		update();
		window.addEventListener("scroll", update);
		window.addEventListener("keydown", handleEscape);
		return () => {
			document.removeEventListener("pointerdown", dismiss);
			document.removeEventListener("focusin", dismiss);
			window.removeEventListener("scroll", update);
			window.removeEventListener("keydown", handleEscape);
		};
	}, []);
	return (
		<header>
			<div className="wrap flex items-center justify-between">
				<a href="#home" aria-label="Anshil Chotara home">
					<Image src="/ac.svg" alt="" width={51} height={51} />
				</a>

				<a
					className="btn small"
					href="/resume.pdf"
					download="Anshil-Chotara.pdf"
				>
					Resume <ArrowDownToLine size={16} />
				</a>
				<Snowfall />
				<Chat closeMenu={() => toggle(false)} />
				<button
					type="button"
					className="menu"
					aria-controls="navigation"
					aria-expanded={open}
					aria-label="Toggle navigation"
					ref={menu}
					onClick={() => toggle(!open)}
				>
					<span className="bars" aria-hidden="true" />
				</button>
				<nav className={open ? "open" : ""} id="navigation">
					{nav.map((n) => (
						<a
							key={n}
							aria-current={active === n ? "location" : undefined}
							href={`#${n.toLowerCase()}`}
							onClick={() => toggle(false)}
						>
							{n}
						</a>
					))}
				</nav>
			</div>
		</header>
	);
}
export function Toolkit() {
	const [selected, set] = useState(0);
	const [, tools, copy, index] = skills[selected];
	const Icon = [CodeXml, Server, BrainCircuit, Database][selected];
	return (
		<MotionConfig reducedMotion="user">
			<div className="kit">
				<div className="choices">
					{skills.map(([title], i) => (
						<button
							type="button"
							key={title}
							onClick={() => set(i)}
							onFocus={() => set(i)}
							onPointerEnter={(e) => {
								if (e.pointerType === "mouse") set(i);
							}}
							aria-pressed={i === selected}
							aria-controls="example"
						>
							<span className="mono">0{i + 1}</span>
							{title}
							<ArrowUpRight />
						</button>
					))}
				</div>
				<div id="example" aria-live="polite">
					<motion.div
						key={selected}
						initial={{ opacity: 0.68, y: 8 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.27 }}
					>
						<div className="schematic" aria-hidden="true">
							<div className="plates">
								<i />
								<i />
								<i>
									<Icon strokeWidth={1.3} />
								</i>
							</div>
						</div>
						<div className="chips">
							{tools.split(" · ").map((tool) => (
								<span key={tool}>{tool}</span>
							))}
						</div>
						<p>{copy}</p>
						<a href={`#${projects[index].slug}`}>
							{projects[index].title} <ArrowUpRight size={17} />
						</a>
					</motion.div>
				</div>
			</div>
			<noscript>
				{skills.map(([title, list]) => (
					<p key={title}>
						{title} — {list}
					</p>
				))}
			</noscript>
		</MotionConfig>
	);
}
export function CopyMail() {
	const [status, set] = useState("");
	return (
		<button
			type="button"
			className="copy"
			aria-live="polite"
			onClick={async () => {
				try {
					await navigator.clipboard.writeText(email);
					set("Copied");
				} catch {
					set("Select the address to copy");
				}
			}}
		>
			{status === "Copied" ? <Check /> : <Copy />}
			{status || "Copy email"}
		</button>
	);
}
export function Certificate() {
	const dialog = useRef<HTMLDialogElement>(null);
	return (
		<>
			<a
				className="inline-flex items-center gap-2"
				href="/certificate.pdf"
				onClick={(e) => {
					if (dialog.current?.showModal) {
						e.preventDefault();
						dialog.current.showModal();
					}
				}}
			>
				View certificate <ArrowUpRight size={18} />
			</a>
			<dialog ref={dialog} aria-label="Udemy certificate">
				<form method="dialog">
					<button type="submit" aria-label="Close certificate">
						<X />
					</button>
				</form>
				<Image
					width={1440}
					height={1060}
					src="/certificate.webp"
					alt="Anshil Chotara’s Udemy course certificate"
				/>
				<a href="/certificate.pdf" download>
					Download PDF ↓
				</a>
			</dialog>
		</>
	);
}
export function ScrollMotion() {
	useEffect(() => {
		let disposed = false,
			cleanup = () => {};
		Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("lenis")])
			.then(([{ gsap }, { ScrollTrigger }, { default: Lenis }]) => {
				if (disposed) return;
				gsap.registerPlugin(ScrollTrigger);
				const media = gsap.matchMedia();
				media.add("(prefers-reduced-motion: no-preference)", () => {
					const smooth = new Lenis({
						autoRaf: true,
						lerp: 0.115,
						anchors: true,
						prevent: (node) =>
							node.tagName === "DIALOG" || node.tagName === "TEXTAREA",
					});
					smooth.on("scroll", () => ScrollTrigger.update());
					const exit = {
						trigger: ".hero",
						start: "top top",
						end: "bottom top",
						scrub: 0.35,
					};
					gsap.to(".model", {
						yPercent: 13,
						scale: 0.79,
						rotation: 6,
						ease: "none",
						scrollTrigger: exit,
					});
					gsap.to(".dial", {
						rotation: 115,
						ease: "none",
						scrollTrigger: { ...exit },
					});
					gsap.to(".intro", {
						yPercent: 9,
						scale: 0.94,
						transformOrigin: "left center",
						ease: "none",
						scrollTrigger: { ...exit },
					});
					for (const article of document.querySelectorAll("article")) {
						gsap.fromTo(
							article,
							{ scale: 0.92 },
							{
								scale: 1,
								ease: "power1.out",
								scrollTrigger: {
									trigger: article,
									start: "top bottom",
									end: "center 58%",
									scrub: 0.35,
								},
							},
						);
						gsap.fromTo(
							article.querySelectorAll(".shot img"),
							{ yPercent: -5 },
							{
								yPercent: 5,
								ease: "none",
								scrollTrigger: {
									trigger: article,
									start: "top bottom",
									end: "bottom top",
									scrub: 0.35,
								},
							},
						);
					}
					gsap.fromTo(
						"#contact .wrap",
						{ scale: 0.93 },
						{
							scale: 1,
							ease: "none",
							scrollTrigger: {
								trigger: "#contact",
								start: "top bottom",
								end: "clamp(center center)",
								scrub: 0.32,
							},
						},
					);
					const observer = new ResizeObserver(() => {
						smooth.resize();
						ScrollTrigger.refresh();
					});
					observer.observe(document.body);

					gsap.fromTo(
						".portrait img",
						{ yPercent: -4 },
						{
							yPercent: 4,
							ease: "none",
							scrollTrigger: {
								trigger: ".portrait",
								start: "top bottom",
								end: "bottom top",
								scrub: true,
							},
						},
					);
					// Keep navigation targets stationary. Only their contents move.
					for (const section of document.querySelectorAll(
						"main > section:not(#home)",
					)) {
						const label = section.querySelector(".label");
						const heading = section.querySelector("h2");
						if (!label || !heading) continue;
						gsap
							.timeline({
								defaults: { ease: "power2.out" },
								scrollTrigger: {
									trigger: label,
									start: "clamp(top 96%)",
									end: "clamp(top 56%)",
									scrub: 0.25,
								},
							})
							.fromTo(
								section,
								{ "--section-progress": 0 },
								{ "--section-progress": 1, duration: 0.85 },
								0,
							)
							.from(label, { opacity: 0.25, x: -18, duration: 0.55 }, 0)
							.from(
								heading,
								{
									opacity: 0.15,
									y: 42,
									scale: 0.92,
									transformOrigin: "left bottom",
									clipPath: "inset(0 0 88% 0)",
									duration: 1,
								},
								0.12,
							);
					}
					const reveal = (selector: string, props: gsap.TweenVars) => {
						for (const el of document.querySelectorAll(selector)) {
							gsap.from(el, {
								opacity: 0.28,
								y: 36,
								ease: "power2.out",
								...props,
								scrollTrigger: {
									trigger: el,
									start: "clamp(top 98%)",
									end: "clamp(top 69%)",
									scrub: 0.22,
								},
							});
						}
					};
					reveal("#about p", { y: 22 });
					reveal(".portrait", {
						scale: 0.88,
						clipPath: "inset(12% 6% 12% 6% round 24px)",
					});
					reveal("#example", { scale: 0.88 });
					gsap.from(".choices button", {
						x: -24,
						opacity: 0.35,
						stagger: 0.13,
						duration: 0.64,
						scrollTrigger: {
							trigger: ".choices",
							start: "clamp(top 95%)",
							end: "clamp(top 52%)",
							scrub: 0.24,
						},
					});
					reveal(".shot", {
						scale: 0.94,
						clipPath: "inset(0 18% 0 0 round 20px)",
					});
					reveal("article>div", { y: 48 });
					reveal(".row", { x: -22, y: 12 });
					reveal("#contact .mail, #contact .actions", { y: 20 });
					const refresh = () => ScrollTrigger.refresh();
					document
						.querySelectorAll("details")
						.forEach((d) => void d.addEventListener("toggle", refresh));
					return () => {
						observer.disconnect();
						smooth.destroy();
						document
							.querySelectorAll("details")
							.forEach((d) => void d.removeEventListener("toggle", refresh));
					};
				});
				cleanup = () => media.revert();
			})
			.catch(() => {});
		return () => {
			disposed = true;
			cleanup();
		};
	}, []);
	return null;
}

export function Intro() {
	const [finished, setFinished] = useState(false);
	useEffect(() => {
		if (finished) return;
		const skip = () => setFinished(true);
		if (
			window.location.hash ||
			window.scrollY > 0 ||
			matchMedia("(prefers-reduced-motion: reduce)").matches
		) {
			skip();
			return;
		}
		document.addEventListener("focusin", skip);
		window.addEventListener("pointerdown", skip);
		window.addEventListener("scroll", skip);
		const timeout = window.setTimeout(skip, 1800);
		return () => {
			document.removeEventListener("focusin", skip);
			window.removeEventListener("pointerdown", skip);
			window.removeEventListener("scroll", skip);
			window.clearTimeout(timeout);
		};
	}, [finished]);
	return finished ? null : (
		<div
			className="boot"
			onAnimationEnd={(event) => {
				if (event.target === event.currentTarget) setFinished(true);
			}}
			aria-hidden="true"
		>
			<div className="face">
				<i />
				<i />
			</div>
			<div className="mono">AC–01 &nbsp; / &nbsp; Anshil Chotara</div>
			<div className="sweep" />
		</div>
	);
}
