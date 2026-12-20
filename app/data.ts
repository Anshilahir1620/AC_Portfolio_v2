export const name = "Anshil Chotara";
export const email = "anshilchotara@gmail.com";
export const github = "https://github.com/Anshilahir1620";
export const linkedin = "https://www.linkedin.com/in/anshil-chotara-776075250/";
export const url =
	process.env.NEXT_PUBLIC_SITE_URL || "https://anshilahir.vercel.app";
export const location = "Rajkot, Gujarat, India";
export const nav = [
	"Home",
	"About",
	"Skills",
	"Projects",
	"Experience",
	"Contact",
];
export const skills = [
	[
		"Frontend development",
		"React · Next.js · TypeScript · JavaScript · HTML · CSS",
		"I built the grocery storefront with Next.js and connected product filters to the catalog API.",
		1,
	],
	[
		"Backend engineering",
		"Python · FastAPI · REST · JWT · SQLAlchemy",
		"I connected authenticated requests to database operations for carts and orders.",
		1,
	],
	[
		"AI & machine learning",
		"Gemini · LangChain · Pinecone · scikit-learn · pandas · NumPy",
		"I used vector search to find passages for a quiz on a specific topic.",
		0,
	],
	[
		"Databases & tools",
		"MySQL · MongoDB · Git · GitHub · Postman · Vercel",
		"I tested the prediction endpoints in Postman. I’m learning Docker to make local environments easier to reproduce.",
		2,
	],
] as const;
export const projects = [
	{
		title: "MCQ Agent",
		category: "Generative AI",
		slug: "mcq-agent",
		repo: "MCQ_Agent",
		tech: "React · FastAPI · LangChain · Gemini · Pinecone",
		intro:
			"I built a quiz generator that turns lecture notes into practice questions and explains each answer.",
		body: "A long PDF can cover several subjects. To keep a quiz on topic, I split extracted text into passages. For a focused quiz, the API uses Gemini embeddings and Pinecone to retrieve relevant passages. For a general quiz, it uses the document chunks directly.",
		flow: "The React interface sends a document to FastAPI. Gemini generates structured questions from the selected text. Quiz mode withholds the answers until submission, then shows feedback and offers a PDF answer key.",
	},
	{
		title: "Ekomart",
		category: "Full-stack commerce",
		slug: "ekomart-frontend",
		repo: "ekomart-backend",
		client: "ekomart-frontend-",
		tech: "Next.js · FastAPI · MySQL · JWT · Razorpay",
		intro:
			"I connected a grocery storefront to a Python API so shoppers can search the catalog, filter products and check out.",
		body: "The challenge was keeping each shopper’s cart and order history tied to the right account. I used JWT authentication for protected requests and stored products and orders in MySQL.",
		flow: "The Next.js storefront, branded Freshmart in the live demo, calls FastAPI for catalog and cart operations. I integrated Razorpay for payments and added order confirmation emails.",
	},
	{
		title: "Stock Trend Prediction",
		category: "Machine learning",
		slug: "ml-stock-prediction",
		repo: "ml-stock-prediction",
		tech: "Python · pandas · scikit-learn · FastAPI · NumPy",
		intro:
			"I built a pipeline to explore whether market history can help classify the next trading day’s return as positive or non-positive.",
		body: "Stocks and commodities trade at different prices. I used daily returns, opening gaps, daily ranges and previous trends as features. The training script drops rows without a known next-day return and fits a separate Random Forest classifier for each asset.",
		flow: "The pipeline downloads historical prices with yfinance, prepares features in pandas and saves the models for FastAPI. I tested API responses with Postman. The training script doesn’t report held-out accuracy, so predictive performance remains unverified.",
	},
];
export const education = [
	[
		"2025 – 2027",
		"B.Tech in Computer Science Engineering",
		"In progress · CGPA 7.0/10",
	],
	["2022 – 2024", "Diploma in Computer Engineering", "CGPA 8.19/10"],
];
