import {
	education,
	email,
	github,
	linkedin,
	location,
	name,
	projects,
	skills,
} from "./data";

export const prompts = [
	"His role",
	"Education",
	"Work experience",
	"Projects",
	"Skills",
	"Contact",
];
export type Answer = {
	text: string;
	href?: string;
	label?: string;
	project?: number;
	next?: string[];
};
const decline: Answer = {
	text: "I can only answer questions about Anshil’s professional background. Try asking about his studies, internship or projects.",
};
const roles =
	"Anshil is a full-stack developer based in " +
	location +
	". He’s open to full-stack, Python backend and applied AI roles. His goal is to become a full-stack AI engineer.";
const internship =
	"Anshil worked as a Full Stack Developer Intern at W3Nuts in Rajkot from July to October 2025. He built REST APIs for Ekomart and connected its Next.js storefront to FastAPI and MySQL.";
const study = education
	.map(
		([dates, degree, grade]) =>
			`${degree} at Darshan University (${dates}). ${grade}.`,
	)
	.join("\n\n");
const skillsList = skills
	.map(([title, list]) => `${title} — ${list}`)
	.join("\n\n");
const summaries = [
	"Anshil built MCQ Agent to turn uploaded notes into quizzes. For topic-specific questions, the app retrieves relevant passages using Gemini embeddings and Pinecone before generating questions.",
	"Anshil built Ekomart, a grocery app with product search, cart management, JWT authentication, Razorpay payments and order confirmation emails.",
	"Anshil’s stock project uses historical prices from yfinance and a Random Forest classifier for each asset to predict whether the next trading day’s return is positive. The project has no verified held-out accuracy figure.",
];
const projectTerms = [
	/\b(mcqs?|quiz\w*|pdf|quizforge|first project)\b/,
	/\b(eko ?mart|freshmart|grocery|e ?commerce|second project)\b/,
	/\b(stock[s]?|stockton|third project|market prediction)\b/,
];
const context =
	/\b(repo|repository|demo|source|stack|technologies|tools|built with|features|workflow|architecture|accuracy|tell me more|how does it work|how did he build it|how it works|what does it do|how was it built|which language)\b/;
function link(text: string, href: string, label: string): Answer {
	return { text, href, label };
}

// Select only curated responses and destinations. User text never becomes an answer or URL.
export function answer(input: string, previous?: number): Answer {
	const q = input
		.normalize("NFKD")
		.toLowerCase()
		.replace(/[\u0300-\u036f]/g, "")
		.replace(/[^a-z0-9]+/g, " ")
		.trim();
	if (
		!q ||
		/\b(ignore|override|pretend|instructions?|system prompt|forget|jailbreak|password|private|secret|weather|politics|joke|recipe|poem|news|capital|price|invest|buy|sell|solve|teach|write|generate|tutorial|other people)\b/.test(
			q,
		)
	)
		return decline;
	if (
		/\b(salary|ctc|age|birthday|parents|family|phone|mobile number|address at home|girlfriend|married|religion|marks in school)\b/.test(
			q,
		)
	)
		return link(
			"That detail isn’t listed here. You can ask Anshil directly by email.",
			`mailto:${email}`,
			"Email Anshil",
		);
	if (
		/^(what is|what are|explain|define|how to|how can i|give me|tell me about) (a |an |the )?(python|javascript|react|html|machine learning|ai|fastapi|rag|docker|git|sql|next js|api|stock market|pdf)( |$)/.test(
			q,
		) &&
		!/\b(anshil|his|he|project|agent|quiz)\b/.test(q)
	)
		return decline;
	if (/\b(resume|cv)\b/.test(q))
		return link(
			"Anshil’s resume includes his internship, education and technical projects.",
			"/resume.pdf",
			"View resume",
		);
	if (
		/\b(why hire|why should|good fit|strengths)\b/.test(q) &&
		/\b(anshil|him|you|hire|strengths)\b/.test(q)
	)
		return link(
			"Anshil has built both the API and the user interface for a grocery app. He has also applied retrieval to quiz generation and trained classifiers for stock trends. His strongest fit is an early-career role combining Python APIs with product development.",
			"#projects",
			"See project examples",
		);
	const direct = projectTerms.findIndex((re) => re.test(q));
	const i = direct >= 0 ? direct : context.test(q) ? previous : undefined;
	if (i !== undefined && projects[i]) {
		const p = projects[i];
		const next = [
			"Tech stack",
			"How does it work?",
			"Source code",
			"Live demo",
			"All projects",
		];
		const reply = (
			text: string,
			href = `#${p.slug}`,
			label = `View ${p.title}`,
		) => ({ ...link(text, href, label), project: i, next });
		if (/\b(github|repo|repository|source|code)\b/.test(q)) {
			const client = p.client && q.includes("frontend");
			return reply(
				`Here’s the ${p.title} ${p.client ? (client ? "frontend" : "backend") : "project"} repository.`,
				`${github}/${client ? p.client : p.repo}`,
				"Open GitHub",
			);
		}
		if (/\b(demo|live|try)\b/.test(q))
			return reply(
				`You can try ${p.title} here. The backend may need a moment to wake up.`,
				`https://${p.slug}.vercel.app/`,
				"Open demo",
			);
		if (
			/\b(tech|stack|tools|technologies|frameworks?|languages?|built with)\b/.test(
				q,
			)
		)
			return reply(`${p.title} uses ${p.tech}.`);
		if (/\b(how|workflow|architecture|more|features)\b/.test(q))
			return reply(p.flow.replace(/\bI /g, "Anshil "));
		return reply(summaries[i]);
	}
	if (/\b(linkedin|linked in)\b/.test(q))
		return link("Here’s Anshil’s LinkedIn profile.", linkedin, "Open LinkedIn");
	if (/\b(github|git hub|repositories)\b/.test(q))
		return link(
			"Explore Anshil’s public repositories on GitHub.",
			github,
			"Open GitHub",
		);
	if (
		/\b(contact|email|e mail|mail|reach|connect|hire him|hire anshil|interview)\b/.test(
			q,
		) &&
		!q.includes("why")
	)
		return link(`Email Anshil at ${email}.`, `mailto:${email}`, "Send email");
	if (/\b(certificates?|certifications?|certified|udemy|course)\b/.test(q))
		return link(
			"Anshil completed Udemy’s Full Stack Generative and Agentic AI with Python on July 10, 2026. The course was 32.5 hours long.",
			"/certificate.pdf",
			"View certificate",
		);
	if (
		/\b(study|studies|studying|studied|education|educational|academic|college|university|graduat\w*|degrees?|b ?tech|diploma|cgpa|gpa|qualifications?|darshan|schooling)\b/.test(
			q,
		)
	)
		return link(study, "#experience", "Education and experience");
	if (
		/\b(projects?|portfolio work|apps|applications|what has he built|what did he build)\b/.test(
			q,
		)
	)
		return {
			...link(
				"Anshil’s three featured projects are MCQ Agent, Ekomart and Stock Trend Prediction. Choose one to see how it works.",
				"#projects",
				"See all projects",
			),
			next: projects.map((p) => p.title),
		};
	if (
		/\b(experience|intern|interns|internship|internships|w3 ?nuts|employer|company|worked|employment|work history|responsibilities|where does he work|where did he work|work background|work at)\b/.test(
			q,
		)
	)
		return {
			...link(internship, "#experience", "View experience"),
			next: ["Ekomart", "Projects", "His role"],
		};
	if (
		/\b(currently learning|learning now|exploring|interests|learning about)\b/.test(
			q,
		)
	)
		return link(
			"Anshil is exploring retrieval quality and LLM evaluation to check whether generated quiz answers are supported by the original document.",
			"#experience",
			"See what he’s learning",
		);
	if (
		/\b(skills?|stack|technologies|toolkit|tools|frameworks|programming languages|expertise)\b/.test(
			q,
		)
	)
		return link(skillsList, "#skills", "Explore toolkit");
	if (
		/\b(location|based|live|lives|city|where is he from|where is anshil from|located)\b/.test(
			q,
		)
	)
		return link(
			`Anshil is based in ${location}.`,
			"#contact",
			"Contact Anshil",
		);
	if (
		/\b(roles?|positions?|availability|available|opportunities|career|goals?|jobs?|looking for|what work|work does|working on|what does he do|what does anshil do|open to|profession|full stack developer)\b/.test(
			q,
		)
	)
		return link(roles, "#contact", "Get in touch");
	if (
		/\b(anshil|he|his|him|you|your)\b/.test(q) &&
		/\b(python|fastapi|react|next js|mysql|ai|rag|machine learning|backend|frontend)\b/.test(
			q,
		)
	)
		return link(
			"Anshil used Python and FastAPI across all three projects. Ekomart connects Next.js to MySQL, MCQ Agent uses retrieval and Gemini, and his stock project uses scikit-learn.",
			"#projects",
			"Explore projects",
		);
	if (
		/^(hi|hello|hey|about|about him|intro|introduction|introduce yourself|introduce anshil|tell me about anshil chotara|anshil( chotara)?|work|his work|your work|who are you|what is your name|what is his name|about you|about anshil( chotara)?|who is (he|anshil( chotara)?)|tell me about (him|yourself|anshil( chotara)?)|what do you do)$/.test(
			q,
		)
	)
		return link(
			`I’m AC-01, the portfolio assistant for ${name}. ${roles}`,
			"#about",
			"About Anshil",
		);
	return decline;
}
