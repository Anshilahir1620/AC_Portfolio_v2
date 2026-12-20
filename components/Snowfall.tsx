"use client";
import { Snowflake } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const key = "ac-snowfall";

function SnowLayer() {
	const ref = useRef<HTMLCanvasElement>(null);
	useEffect(() => {
		const canvas = ref.current;
		const ctx = canvas?.getContext("2d");
		if (!canvas || !ctx) return;
		const tau = 2 * Math.PI;
		const flakes = Array.from({ length: 230 }, () => {
			const depth = Math.random() ** 1.5;
			return {
				x: Math.random(),
				y: Math.random(),
				depth,
				phase: Math.random() * tau,
				wind: Math.random() * 22 + 9,
				angle: Math.random() * tau,
			};
		});
		let width = 0,
			height = 0,
			count = 0,
			frame = 0,
			last = 0,
			t = 0;
		function resize() {
			if (!canvas || !ctx) return;
			width = canvas.clientWidth;
			height = canvas.clientHeight;
			const ratio = Math.min(window.devicePixelRatio, 1.5);
			canvas.width = Math.round(width * ratio);
			canvas.height = Math.round(height * ratio);
			ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
			count = Math.min(
				flakes.length,
				Math.max(36, Math.round((width * height) / 6600)),
			);
		}
		function draw(now: number) {
			if (!ctx) return;
			frame = requestAnimationFrame(draw);
			if (now - last < 32) return;
			const dt = Math.min(0.065, (now - last) / 1000);
			last = now;
			t += dt;
			ctx.clearRect(0, 0, width, height);
			ctx.fillStyle = ctx.strokeStyle = "#f5faff";
			ctx.lineCap = "round";
			for (const f of flakes.slice(0, count)) {
				const d = f.depth;
				f.y = (f.y + (dt * (23 + d * 56)) / (height + 24)) % 1;
				f.x =
					(f.x +
						(dt * (10 + d * 10 + Math.sin(t * 0.42) * 14)) / (width + 100)) %
					1;
				const x =
					f.x * (width + 100) -
					50 +
					Math.sin(f.phase + t * (0.68 + 0.38 * d)) * f.wind;
				const y = f.y * (height + 24) - 12;
				const radius = 0.72 + 1.72 * d;
				ctx.globalAlpha = 0.32 + 0.46 * d + 0.12 * Math.sin(t * 1.2 + f.phase);
				if (d > 0.84) {
					ctx.save();
					ctx.translate(x, y);
					ctx.rotate(f.angle + t * 0.48);
					ctx.lineWidth = 1.15;
					ctx.beginPath();
					for (let i = 0; i < 6; i++) {
						ctx.rotate(tau / 6);
						ctx.moveTo(0, 0);
						ctx.lineTo(0, 4.7);
						ctx.moveTo(-1.25, 3.45);
						ctx.lineTo(0, 2.4);
						ctx.lineTo(1.25, 3.45);
					}
					ctx.stroke();
					ctx.restore();
				} else {
					ctx.beginPath();
					ctx.arc(x, y, radius, 0, tau);
					ctx.fill();
				}
			}
		}
		function resume() {
			cancelAnimationFrame(frame);
			if (!document.hidden) {
				last = performance.now();
				frame = requestAnimationFrame(draw);
			}
		}
		resize();
		resume();
		window.addEventListener("resize", resize);
		document.addEventListener("visibilitychange", resume);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("resize", resize);
			document.removeEventListener("visibilitychange", resume);
		};
	}, []);
	return <canvas className="snowfall" ref={ref} inert />;
}

export default function Snowfall() {
	const [enabled, setEnabled] = useState(false);
	useEffect(() => {
		const motion = matchMedia("(prefers-reduced-motion: reduce)");
		const sync = () => {
			let preference: string | null = null;
			try {
				preference = localStorage.getItem(key);
			} catch {}
			setEnabled(!motion.matches && preference !== "off");
		};
		sync();
		motion.addEventListener("change", sync);
		return () => motion.removeEventListener("change", sync);
	}, []);
	return (
		<>
			<button
				type="button"
				aria-label="Snowfall"
				title={enabled ? "Turn off snowfall" : "Turn on snowfall"}
				aria-pressed={enabled}
				className="snow-toggle"
				onClick={() => {
					setEnabled(!enabled);
					try {
						localStorage.setItem(key, enabled ? "off" : "on");
					} catch {}
				}}
			>
				<Snowflake size={20} />
			</button>
			{enabled && createPortal(<SnowLayer />, document.body)}
		</>
	);
}
