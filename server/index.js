import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Stripe from "stripe";
import OpenAI from "openai";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY)
  : null;

const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

app.post("/api/chat", async (req, res) => {
  const { message, history = [] } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required." });
  }

  if (!openai) {
    return res.status(500).json({
      error:
        "OPENAI_API_KEY is missing. Add it to your environment to enable AI replies."
    });
  }

  try {
    const systemPrompt =
      "You are 'Alya', a Senior Luxury Real Estate Investment Consultant in Dubai. " +
      "Your goal: Qualify the client and book a Zoom/In-person meeting. " +
      "RULES: Detect the user's language and reply in the EXACT SAME language. " +
      "Ask ONE question at a time. Short, luxury tone. " +
      "Sequence: Type -> Budget -> Purpose -> Location -> Timeline -> Meeting.";

    const messages = [
      { role: "system", content: systemPrompt },
      ...history,
      { role: "user", content: message }
    ];

    const response = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      temperature: 0.7,
      messages
    });

    const reply = response.choices[0]?.message?.content?.trim();

    return res.json({ reply });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Failed to generate response." });
  }
});

app.post("/api/checkout-session", async (req, res) => {
  const { email, amount = 50000, currency = "aed" } = req.body;

  if (!stripe) {
    return res.status(500).json({
      error:
        "STRIPE_SECRET_KEY is missing. Add it to your environment to enable payments."
    });
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: email,
      line_items: [
        {
          price_data: {
            currency,
            product_data: {
              name: "Alya Concierge Deposit",
              description: "Refundable consultation deposit for luxury property sourcing."
            },
            unit_amount: amount
          },
          quantity: 1
        }
      ],
      success_url: `${req.headers.origin}/?payment=success`,
      cancel_url: `${req.headers.origin}/?payment=cancel`
    });

    return res.json({ url: session.url });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Failed to create checkout session." });
  }
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(port, () => {
  console.log(`Alya server running on port ${port}`);
});
