"use client";
import { useGaze, target, type Gaze } from "./useGaze";
import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
const Robot = dynamic(() => import("./Robot"), { ssr: false });
class Boundary extends Component<{ children: ReactNode; onFail: () => void }> {
	state = { failed: false };
	static getDerivedStateFromError() {
		return { failed: true };
	}
	componentDidCatch() {
		this.props.onFail();
	}
	render() {
		return this.state.failed ? null : this.props.children;
	}
}
export function Scene() {
	const [poses, loaded] = useState(false);
	const box = useRef<HTMLDivElement>(null);
	const gaze = useGaze(box);
	const [motionOn, setMotion] = useState(false);
	const [active, setActive] = useState(false),
		[failed, fail] = useState(false),
		[shown, show] = useState(false);
	useEffect(() => {
		const motion = matchMedia("(prefers-reduced-motion: reduce)");
		let visible = false;
		let supported: boolean | undefined;
		function canRender() {
			if (supported !== undefined) return supported;
			const gl = document.createElement("canvas").getContext("webgl2");
			supported = Boolean(gl);
			gl?.getExtension("WEBGL_lose_context")?.loseContext();
			return supported;
		}
		const update = () => {
			const moving = visible && !motion.matches && !document.hidden;
			setMotion(moving);
			const run =
				moving &&
				Boolean(window.WebGL2RenderingContext) &&
				navigator.hardwareConcurrency >= 3 &&
				canRender();
			setActive(run);
			if (!run) show(false);
		};
		const observer = new IntersectionObserver(([e]) => {
			visible = e.isIntersecting;
			update();
		});

		if (box.current) observer.observe(box.current);
		motion.addEventListener("change", update);
		document.addEventListener("visibilitychange", update);
		return () => {
			observer.disconnect();
			motion.removeEventListener("change", update);
			document.removeEventListener("visibilitychange", update);
		};
	}, []);
	return (
		<div
			ref={box}
			className="stage"
			aria-label="AC-01, a floating silver robot with an orange visor display"
			role="img"
		>
			<div className="dial" />
			<div className="shadowBase" />
			<div
				className="still"
				style={{
					opacity:
						(shown && !failed) || (motionOn && (!active || failed) && poses)
							? 0
							: 1,
				}}
			/>
			{motionOn && (!active || failed) && (
				<PoseSequence gaze={gaze} loaded={loaded} />
			)}
			<div className="live" style={{ opacity: shown ? 1 : 0 }}>
				{active && !failed && (
					<Boundary onFail={() => fail(true)}>
						<Robot
							gaze={gaze}
							ready={() => show(true)}
							lost={() => fail(true)}
						/>
					</Boundary>
				)}
			</div>
		</div>
	);
}
function PoseSequence({
	gaze,
	loaded,
}: {
	gaze: Gaze;
	loaded: (on: boolean) => void;
}) {
	const el = useRef<HTMLCanvasElement>(null);
	useEffect(() => {
		const ctx = el.current?.getContext("2d");
		if (!ctx) return;
		let previous = -1;
		const rows = new Map<number, HTMLImageElement>();
		let id = 0,
			alive = true,
			x = -0.5,
			y = 0,
			prev = 0;
		const frame = (now: number) => {
			if (!el.current || !alive) return;
			const goal = target(gaze, now);
			const blend = 1 - Math.exp(-0.009 * Math.min(350, now - prev));
			prev = now;
			x += (goal.x - x) * blend;
			y += (goal.y - y) * blend;
			const col = Math.round((x + 1) * 4);
			const row = Math.round((y + 1) * 2);
			const index = row * 9 + col;
			let strip = rows.get(row);
			if (!strip) {
				strip = new Image();
				strip.src = `/gaze-${row}.webp`;
				rows.set(row, strip);
			}
			if (previous !== index && strip.complete && strip.naturalWidth) {
				if (previous === -1) loaded(true);
				ctx.clearRect(0, 0, 800, 800);
				ctx.drawImage(strip, col * 800, 0, 800, 800, 0, 0, 800, 800);
				previous = index;
			}
			el.current.style.transform = `translateY(${1.35 * Math.sin(now * 0.00165)}%)`;
			id = requestAnimationFrame(frame);
		};
		frame(performance.now());
		return () => {
			alive = false;
			loaded(false);
			cancelAnimationFrame(id);
		};
	}, [gaze, loaded]);
	return <canvas width={800} height={800} ref={el} className="poses" />;
}
