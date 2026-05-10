import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { getMongoClient } from "@/lib/mongodb";

const requiredFields = ["name", "email", "projectType", "budget"];

export async function POST(request: Request) {
  const body = await request.json();
  const missing = requiredFields.filter((field) => !body[field]);

  if (missing.length > 0) {
    return NextResponse.json({ error: `Missing fields: ${missing.join(", ")}` }, { status: 400 });
  }

  const lead = {
    name: String(body.name),
    email: String(body.email),
    projectType: String(body.projectType),
    budget: String(body.budget),
    message: body.message ? String(body.message) : "",
    source: "website",
    status: "new",
    createdAt: new Date()
  };

  const client = await getMongoClient();
  const database = client.db(process.env.MONGODB_DB ?? "breaking-culture");
  await database.collection("leads").insertOne(lead);

  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && process.env.LEAD_NOTIFY_TO) {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT ?? 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM ?? process.env.SMTP_USER,
      to: process.env.LEAD_NOTIFY_TO,
      subject: `New The Breaking Culture lead: ${lead.projectType}`,
      text: `Name: ${lead.name}\nEmail: ${lead.email}\nProject: ${lead.projectType}\nBudget: ${lead.budget}\nMessage: ${lead.message}`
    });
  }

  return NextResponse.json({ ok: true });
}
