import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function escapeHtml(str: string) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function cleanString(value: unknown, maxLength = 2000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const website = cleanString(body.website, 200);
    // Honeypot triggered: pretend success without sending email
    if (website) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    // Basic timing check against automated instant-submit bots
    const formLoadedAt =
      typeof body.formLoadedAt === "number" ? body.formLoadedAt : 0;
    if (formLoadedAt > 0 && Date.now() - formLoadedAt < 1200) {
      return NextResponse.json(
        { ok: false, error: "Please take a moment before submitting." },
        { status: 400 }
      );
    }

    const fullName = cleanString(body.fullName, 160);
    const companyName = cleanString(body.companyName, 160);
    const email = cleanString(body.email, 200);
    const country = cleanString(body.country, 120);
    const projectType = cleanString(body.projectType, 160);
    const targetPlatform = cleanString(body.targetPlatform, 160);
    const budget = cleanString(body.budget, 100);
    const launchDate = cleanString(body.launchDate, 120);
    const description = cleanString(body.description, 5000);
    const privacyConsent = body.privacyConsent === true;

    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your full name." },
        { status: 400 }
      );
    }

    if (!email || !isValidEmail(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid business email." },
        { status: 400 }
      );
    }

    if (!country || country.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your country." },
        { status: 400 }
      );
    }

    if (!projectType || !targetPlatform || !budget) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Please select project type, target platform, and estimated budget.",
        },
        { status: 400 }
      );
    }

    if (!description || description.length < 20) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Please provide a brief project description (at least 20 characters).",
        },
        { status: 400 }
      );
    }

    if (!privacyConsent) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please confirm the privacy consent before submitting.",
        },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL;

    if (!resendApiKey || !toEmail) {
      console.error(
        "Missing email configuration: RESEND_API_KEY or CONTACT_TO_EMAIL is not set."
      );
      return NextResponse.json(
        {
          ok: false,
          error:
            "Inquiry email delivery is not configured on the server. Please contact info@bamboos.sk directly.",
        },
        { status: 500 }
      );
    }

    const resend = new Resend(resendApiKey);

    const textLines = [
      "New Custom App Development Inquiry — Bamboos Software Studio",
      "",
      `Full Name: ${fullName}`,
      `Company: ${companyName || "Not provided"}`,
      `Business Email: ${email}`,
      `Country: ${country}`,
      `Project Type: ${projectType}`,
      `Target Platform: ${targetPlatform}`,
      `Estimated Budget: ${budget}`,
      `Desired Launch Date: ${launchDate || "Not specified"}`,
      "",
      "Project Description:",
      description,
    ].join("\n");

    const { error } = await resend.emails.send({
      from: "Bamboos Software Studio <info@bamboos.sk>",
      to: [toEmail],
      replyTo: email,
      subject: `App Development Inquiry: ${fullName}${
        companyName ? ` (${companyName})` : ""
      } — ${budget}`,
      text: textLines,
      html: `
        <div style="font-family: Arial, sans-serif; color: #111827; max-width: 640px;">
          <h2 style="margin-bottom: 16px;">New Custom App Development Inquiry</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr><td style="padding: 6px 0; font-weight: bold;">Full Name:</td><td>${escapeHtml(fullName)}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Company:</td><td>${escapeHtml(companyName || "Not provided")}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Business Email:</td><td>${escapeHtml(email)}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Country:</td><td>${escapeHtml(country)}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Project Type:</td><td>${escapeHtml(projectType)}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Target Platform:</td><td>${escapeHtml(targetPlatform)}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Estimated Budget:</td><td>${escapeHtml(budget)}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Desired Launch:</td><td>${escapeHtml(launchDate || "Not specified")}</td></tr>
          </table>
          <h3 style="margin-bottom: 8px;">Project Description</h3>
          <p style="white-space: pre-wrap; line-height: 1.6;">${escapeHtml(description)}</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend inquiry delivery error:", error);
      return NextResponse.json(
        { ok: false, error: "Failed to deliver project inquiry." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Your project inquiry has been sent. We will review your scope and get back to you shortly.",
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("Software inquiry error:", err);
    return NextResponse.json(
      { ok: false, error: "Server error while processing inquiry." },
      { status: 500 }
    );
  }
}
