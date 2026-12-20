"use client";
import { useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, RotateCcw, X } from "lucide-react";
import { answer, prompts, type Answer } from "../app/answers";

type Turn = { id: number; question: string; reply: Answer };
export default function Chat({ closeMenu }: { closeMenu: () => void }) {
	const dialog = useRef<HTMLDialogElement>(null),
		field = useRef<HTMLInputElement>(null),
		log = useRef<HTMLDivElement>(null);
	const [history, setHistory] = useState<Turn[]>([]);
	const last = history.at(-1);
	function send(raw: string) {
		const question = raw.trim();
		if (!question) return;
		const reply = answer(question, last?.reply.project);
		setHistory([
			...history.slice(-29),
			{ id: (last?.id ?? 0) + 1, question, reply },
		]);
		if (field.current) field.current.value = "";
		field.current?.focus({ preventScroll: true });
		requestAnimationFrame(() => {
			if (log.current) log.current.scrollTop = log.current.scrollHeight;
		});
	}
	return (
		<>
			<button
				type="button"
				className="ask"
				aria-label="Ask about Anshil"
				aria-haspopup="dialog"
				onClick={() => {
					closeMenu();
					dialog.current?.showModal();
					if (matchMedia("(pointer:fine)").matches)
						field.current?.focus({ preventScroll: true });
				}}
			>
				<span className="visor" aria-hidden="true" />
				Ask AC
			</button>
			<dialog
				className="chat"
				aria-labelledby="bot-title"
				ref={dialog}
				onPointerDown={(e) => {
					if (e.target === e.currentTarget) {
						const r = e.currentTarget.getBoundingClientRect();
						if (
							e.clientX < r.left ||
							e.clientX > r.right ||
							e.clientY < r.top ||
							e.clientY > r.bottom
						)
							e.currentTarget.close();
					}
				}}
			>
				<div className="chatbar">
					<span className="visor" aria-hidden="true" />
					<div>
						<strong id="bot-title">Ask about Anshil</strong>
						<small>AC–01 · Portfolio assistant</small>
					</div>
					<button
						type="button"
						aria-label="Clear chat"
						onClick={() => {
							setHistory([]);
							if (field.current) {
								field.current.value = "";
								field.current.focus();
							}
						}}
					>
						<RotateCcw size={17} />
					</button>
					<button
						type="button"
						aria-label="Close chat"
						onClick={() => dialog.current?.close()}
					>
						<X size={21} />
					</button>
				</div>
				<div className="chatlog" ref={log} role="log" aria-label="Conversation">
					<div className="reply">
						Hi! I can answer questions about Anshil’s work, studies and career.
						What would you like to know?
					</div>
					{history.map(({ id, question, reply }) => (
						<div key={id} className="turn">
							<div className="question">{question}</div>
							<div className="reply">
								{reply.text}
								{reply.href && (
									<a href={reply.href} onClick={() => dialog.current?.close()}>
										{reply.label}
										<ArrowUpRight size={15} />
									</a>
								)}
							</div>
						</div>
					))}
					<div className="suggestions">
						{(last?.reply.next ?? prompts).map((q) => (
							<button key={q} type="button" onClick={() => send(q)}>
								{q}
							</button>
						))}
					</div>
				</div>
				<form
					onSubmit={(e) => {
						e.preventDefault();
						send(field.current?.value ?? "");
					}}
				>
					<input
						ref={field}
						maxLength={300}
						autoComplete="off"
						aria-label="Your question"
						placeholder="Ask about Anshil…"
						required
					/>
					<button type="submit" aria-label="Send question">
						<ArrowUp size={21} />
					</button>
				</form>
				<small className="privacy">
					Answers come from this portfolio. Chat stays in this tab.
				</small>
			</dialog>
		</>
	);
}
