import { useRef, useEffect, type RefObject } from "react";

export function useGaze(box: RefObject<HTMLDivElement | null>) {
	const gaze = useRef({ x: -0.55, y: 0, last: -Infinity, tap: -Infinity });
	useEffect(() => {
		const track = (e: PointerEvent) => {
			const rect = box.current?.getBoundingClientRect();
			if (!rect || rect.bottom < 0 || rect.top > innerHeight) return;
			const a = gaze.current;
			a.x = Math.tanh(
				(e.clientX - rect.left - rect.width * 0.5) / (rect.width * 0.34),
			);
			a.y = Math.tanh(
				(e.clientY - rect.top - rect.height * 0.35) / (rect.height * 0.36),
			);
			a.last = e.pointerType === "mouse" ? Infinity : performance.now();
			if (e.type === "pointerdown") a.tap = performance.now();
		};
		const leave = () => {
			gaze.current.last = -Infinity;
		};
		window.addEventListener("pointermove", track, { passive: true });
		window.addEventListener("pointerdown", track, { passive: true });
		document.addEventListener("pointerleave", leave);
		return () => {
			window.removeEventListener("pointermove", track);
			window.removeEventListener("pointerdown", track);
			document.removeEventListener("pointerleave", leave);
		};
	}, [box]);
	return gaze;
}
export type Gaze = ReturnType<typeof useGaze>;
export function target(gaze: Gaze, now: number) {
	const a = gaze.current,
		t = now * 0.001;
	const idle = now - a.last > 3200;
	const nod = Math.max(0, Math.min(1, (now - a.tap) / 530));
	const x = idle ? -0.44 + 0.38 * Math.sin(t * 0.86) : a.x;
	const y =
		(idle ? 0.31 * Math.sin(t * 1.35) : a.y) +
		0.42 * Math.sin(nod * Math.PI * 2) * (1 - nod);
	return { x, y: Math.min(1, Math.max(-1, y)) };
}
