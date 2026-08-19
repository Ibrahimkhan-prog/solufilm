import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { QUOTE_EMAIL } from "@/lib/site";

const resend = new Resend(process.env.RESEND_API_KEY);

// Sandbox sender until the domain is registered and verified in Resend.
// Swap to something like quotes@solufilm.ca once that's set up.
const FROM_ADDRESS = "Solufilm <onboarding@resend.dev>";

type WindowRow = {
  label: string;
  width: string;
  height: string;
  unit: string;
};

export async function POST(req: NextRequest) {
  const body = await req.json();
  const {
    mode,
    windows,
    address,
    city,
    name,
    phone,
    email,
    preferredContact,
  } = body as {
    mode: "full" | "callback";
    windows?: WindowRow[];
    address?: string;
    city?: string;
    name?: string;
    phone?: string;
    email?: string;
    preferredContact?: string;
  };

  const windowsList =
    mode === "full" && windows?.length
      ? windows
          .map(
            (w, i) =>
              `${i + 1}. ${w.label || `Window ${i + 1}`} - ${w.width}${w.unit} x ${w.height}${w.unit}`
          )
          .join("<br>")
      : "N/A - callback request, no window details submitted";

  const businessEmailHtml = `
    <h2>New ${mode === "full" ? "quote" : "callback"} request</h2>
    <p><strong>Name:</strong> ${name || "-"}</p>
    <p><strong>Phone:</strong> ${phone || "-"}</p>
    <p><strong>Email:</strong> ${email || "-"}</p>
    <p><strong>Address:</strong> ${address || "-"}</p>
    <p><strong>City/Area:</strong> ${city || "-"}</p>
    <p><strong>Preferred contact:</strong> ${preferredContact || "-"}</p>
    <p><strong>Windows:</strong><br>${windowsList}</p>
  `;

  try {
    // Notify the business
    await resend.emails.send({
      from: FROM_ADDRESS,
      to: QUOTE_EMAIL,
      subject: `New ${mode === "full" ? "quote" : "callback"} request - ${name || "Unknown"}`,
      html: businessEmailHtml,
    });

    // Confirm to the customer, only if they gave an email (full mode)
    if (mode === "full" && email) {
      await resend.emails.send({
        from: FROM_ADDRESS,
        to: email,
        subject: "We've received your Solufilm quote request",
        html: `
          <p>Hi ${name || "there"},</p>
          <p>Thanks for reaching out to Solufilm. We've received your window details and will follow up shortly with pricing.</p>
          <p>If anything changes in the meantime, feel free to reply to this email.</p>
          <p>- The Solufilm team</p>
        `,
      });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Solufilm quote email error:", error);
    // Still log the submission so nothing is lost even if email fails
    console.log("Solufilm quote request (email failed) →", QUOTE_EMAIL, body);
    return NextResponse.json(
      { ok: false, error: "Email delivery failed" },
      { status: 500 }
    );
  }
}
