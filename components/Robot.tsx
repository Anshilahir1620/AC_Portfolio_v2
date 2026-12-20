"use client";
import { target, type Gaze } from "./useGaze";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei/core/RoundedBox";
import { Environment } from "@react-three/drei/core/Environment";
import { Lightformer } from "@react-three/drei/core/Lightformer";
import { useRef } from "react";
import { type Group, MathUtils } from "three";

const pearl = "#dededb",
	steel = "#858688",
	carbon = "#191a1e",
	orange = "#ff580d";
type Vec = [number, number, number];
function Finish({ c }: { c: string }) {
	return (
		<meshStandardMaterial
			color={c}
			roughness={c === steel ? 0.23 : 0.31}
			metalness={c === pearl ? 0.36 : 0.78}
			emissive={c === orange ? orange : "#000"}
			emissiveIntensity={0.75}
		/>
	);
}
function Case({
	p,
	size,
	r,
	c = pearl,
}: {
	p: Vec;
	size: Vec;
	r: number;
	c?: string;
}) {
	return (
		<RoundedBox position={p} args={size} radius={r} smoothness={7}>
			<Finish c={c} />
		</RoundedBox>
	);
}
function Ring({ y, r, h, c }: { y: number; r: number; h: number; c: string }) {
	return (
		<mesh position-y={y}>
			<cylinderGeometry args={[r, r, h, 96]} />
			<Finish c={c} />
		</mesh>
	);
}
function Joint({ radius }: { radius: number }) {
	return (
		<group scale={radius}>
			<Ring y={0} r={1} h={0.24} c={carbon} />
			<Ring y={0.14} r={0.91} h={0.1} c={steel} />
			<Ring y={0.23} r={0.85} h={0.09} c={orange} />
			<Ring y={0.33} r={0.83} h={0.14} c={carbon} />
			<Ring y={0.42} r={0.74} h={0.08} c={pearl} />
			<Ring y={0.47} r={0.55} h={0.03} c={steel} />
			<Ring y={0.5} r={0.51} h={0.045} c={carbon} />
			<Ring y={0.534} r={0.25} h={0.025} c={steel} />
			<Ring y={0.55} r={0.16} h={0.03} c={carbon} />
			{[0, 1, 2, 3, 4, 5].map((i) => (
				<group key={i} rotation-y={(i * Math.PI) / 3}>
					<mesh position={[0.644, 0.463, 0]}>
						<cylinderGeometry args={[0.039, 0.039, 0.01, 6]} />
						<Finish c={carbon} />
					</mesh>
				</group>
			))}
		</group>
	);
}
function Unit({ ready, gaze }: { ready: () => void; gaze: Gaze }) {
	const head = useRef<Group>(null),
		body = useRef<Group>(null),
		eyes = useRef<Group>(null);
	const count = useRef(0);
	useFrame(({ clock }, delta) => {
		if (!body.current || !head.current || !eyes.current) return;
		if (++count.current === 4) ready();
		const t = clock.elapsedTime;
		const { x, y } = target(gaze, performance.now());
		const damp = (from: number, to: number, rate: number) =>
			MathUtils.damp(from, to, rate, Math.min(0.09, delta));
		const torso = body.current,
			neck = head.current,
			look = eyes.current;
		torso.position.y = 0.075 * Math.sin(t * 1.65) - 0.05 * y;
		torso.rotation.y = damp(torso.rotation.y, 0.14 * x, 3.6);
		torso.rotation.z = damp(torso.rotation.z, -0.026 * x, 3);
		neck.rotation.y = damp(neck.rotation.y, 0.57 * x, 7.4);
		neck.rotation.x = damp(
			neck.rotation.x,
			0.025 + 0.32 * y + 0.018 * Math.sin(t * 2),
			7,
		);
		neck.rotation.z = damp(
			neck.rotation.z,
			0.04 - 0.08 * x + 0.022 * Math.sin(t),
			5,
		);
		look.position.x = damp(look.position.x, 0.115 * x, 17);
		look.position.y = damp(look.position.y, 0.02 - 0.075 * y, 17);
		look.scale.y = 1 - 0.94 * Math.exp(-(((t % 4.7) - 3.8) ** 2) * 145);
	});
	return (
		<group ref={body} rotation-y={-0.12}>
			<group rotation-y={-0.19}>
				<Case p={[0, -1.61, 0]} size={[1.46, 0.47, 1.11]} r={0.23} c={carbon} />
				<Case p={[0, -1.19, 0]} size={[1.97, 1.17, 1.38]} r={0.48} />
				<Case
					p={[0, -1.12, 0.687]}
					size={[0.84, 0.27, 0.07]}
					r={0.034}
					c={steel}
				/>
				<Case
					p={[0, -1.12, 0.721]}
					size={[0.78, 0.225, 0.04]}
					r={0.019}
					c={carbon}
				/>
				{[-1, 0, 1].map((i) => (
					<Case
						key={i}
						p={[i * 0.17, -1.12, 0.746]}
						size={[0.115, 0.051, 0.018]}
						r={0.008}
						c={orange}
					/>
				))}
				{[-1, 1].map((s) => (
					<group key={s} position={[s * 1.09, -1.15, 0]} rotation-z={s * 0.35}>
						<Ring y={0} h={0.66} r={0.343} c={carbon} />
						<Ring y={-0.34} h={0.08} r={0.33} c={steel} />
						<Case p={[0, -0.18, 0]} size={[0.66, 1.1, 0.84]} r={0.32} />
						<group
							position={[s * 0.26, 0.09, 0]}
							rotation-z={(-s * Math.PI) / 2}
						>
							<Joint radius={0.36} />
						</group>
					</group>
				))}
				<Ring y={-0.614} h={0.15} r={0.67} c={steel} />
				<Ring y={-0.45} h={0.25} r={0.51} c={carbon} />
				<Ring y={-0.496} h={0.046} r={0.52} c={orange} />
				<Ring y={-0.34} h={0.13} r={0.57} c={steel} />
			</group>
			<group ref={head} position={[0, 0.71, 0]} rotation={[0.05, -0.41, 0.08]}>
				<Case p={[0, 0, -0.19]} size={[3.13, 2.09, 1.92]} r={0.82} c={steel} />
				<Case p={[0, 0, -0.11]} size={[3.155, 2.12, 1.89]} r={0.8} c={carbon} />
				<Case p={[0, 0, 0.08]} size={[3.18, 2.145, 1.94]} r={0.79} />
				<Case p={[0, 0, 0.68]} size={[2.91, 1.79, 1.02]} r={0.5} c={steel} />
				<Case
					p={[0, 0, 0.728]}
					size={[2.86, 1.73, 1.02]}
					r={0.503}
					c={carbon}
				/>
				<RoundedBox
					args={[2.76, 1.63, 1.03]}
					radius={0.51}
					smoothness={10}
					position-z={0.767}
				>
					<meshPhysicalMaterial
						color="#08090c"
						metalness={0.29}
						roughness={0.16}
						clearcoat={0.58}
						clearcoatRoughness={0.14}
					/>
				</RoundedBox>
				<group ref={eyes} position={[0, 0.02, 1.29]}>
					{[-1, 1].map((s) => (
						<group key={s} position-x={s * 0.49}>
							<RoundedBox
								args={[0.218, 0.54, 0.185]}
								radius={0.092}
								smoothness={6}
							>
								<meshBasicMaterial color="#ff8129" toneMapped={false} />
							</RoundedBox>
							<mesh position-z={0.005}>
								<planeGeometry args={[0.82, 1.05]} />
								<shaderMaterial
									transparent
									depthWrite={false}
									vertexShader="varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}"
									fragmentShader="varying vec2 v; void main(){vec2 d=abs(v-.5); d.y=max(0.,d.y-.135);gl_FragColor=vec4(1.,.26,.015,.57*exp(-10.*length(d)));}"
								/>
							</mesh>
						</group>
					))}
				</group>
				{[-1, 1].map((s) => (
					<group
						key={s}
						position={[s * 1.525, 0, -0.13]}
						rotation-z={(-s * Math.PI) / 2}
					>
						<Joint radius={0.627} />
					</group>
				))}
				{[-2, -1, 0, 1, 2].map((i) => (
					<Case
						key={i}
						p={[0.086 * i, -0.942, 0.911]}
						size={[0.04, 0.04, 0.036]}
						r={0.017}
						c={carbon}
					/>
				))}
			</group>
		</group>
	);
}
export default function Robot({
	ready,
	lost,
	gaze,
}: {
	ready: () => void;
	lost: () => void;
	gaze: Gaze;
}) {
	return (
		<Canvas
			dpr={[1.35, 2]}
			gl={{ alpha: true, antialias: true }}
			camera={{ position: [0, 0.32, 8.6], fov: 34 }}
			onCreated={({ gl }) =>
				gl.domElement.addEventListener("webglcontextlost", lost, { once: true })
			}
		>
			<Environment resolution={256} frames={1}>
				<Lightformer
					intensity={4}
					position={[-4, 4, 1]}
					rotation-y={1.1}
					scale={[2, 8, 1]}
				/>
				<Lightformer
					intensity={3}
					position={[0, 5, 0]}
					rotation-x={Math.PI / 2}
					scale={[8, 4, 1]}
				/>
				<Lightformer
					intensity={6}
					position={[5, 1, -3]}
					rotation-y={-1.2}
					scale={[3, 8, 1]}
				/>
				<Lightformer intensity={1} position={[2, 3, 5]} scale={[5, 0.42, 1]} />
			</Environment>
			<directionalLight position={[-3, 5, 4]} intensity={1.55} />
			<directionalLight position={[4, 3, -4]} intensity={2.2} />
			<pointLight position={[3, -1.3, -1.8]} color="#ff6b26" intensity={14} />
			<Unit gaze={gaze} ready={ready} />
		</Canvas>
	);
}
