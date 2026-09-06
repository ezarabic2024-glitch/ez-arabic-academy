import type { VercelRequest, VercelResponse } from "@vercel/node";

type ContactRequest = {
  fullName?: string;
  email?: string;
  whatsapp?: string;
  country?: string;
  countryCode?: string;
  subject?: string;
  message?: string;
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed.",
    });
  }

  try {
    const {
      fullName,
      email,
      whatsapp,
      country,
      countryCode,
      subject,
      message,
    }: ContactRequest = req.body;

    if (
      !fullName ||
      !email ||
      !whatsapp ||
      !country ||
      !subject ||
      !message
    ) {
      return res.status(400).json({
        success: false,
        message: "Please complete all required fields.",
      });
    }

    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      console.error("RESEND_API_KEY is not configured.");

      return res.status(500).json({
        success: false,
        message: "Email service is not configured.",
      });
    }

    const fullWhatsApp = `${countryCode || ""}${whatsapp}`;

    const safeFullName = escapeHtml(fullName.trim());
    const safeEmail = escapeHtml(email.trim());
    const safeWhatsApp = escapeHtml(fullWhatsApp);
    const safeCountry = escapeHtml(country.trim());
    const safeSubject = escapeHtml(subject.trim());
    const safeMessage = escapeHtml(message.trim()).replace(/\n/g, "<br />");

    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "EZ Arabic Academy <onboarding@resend.dev>",
        to: ["ezarabic2024@gmail.com"],
        reply_to: email.trim(),
        subject: `New Contact Message — ${subject.trim()}`,
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.7; color: #18332F; max-width: 680px;">
            <h2 style="color: #087F78; margin-bottom: 24px;">
              New Contact Message
            </h2>

            <p>
              <strong>Full Name:</strong><br />
              ${safeFullName}
            </p>

            <p>
              <strong>Email:</strong><br />
              ${safeEmail}
            </p>

            <p>
              <strong>WhatsApp:</strong><br />
              ${safeWhatsApp}
            </p>

            <p>
              <strong>Country:</strong><br />
              ${safeCountry}
            </p>

            <p>
              <strong>Subject:</strong><br />
              ${safeSubject}
            </p>

            <div style="
              margin-top: 24px;
              padding: 18px;
              background: #F1FAF8;
              border-radius: 12px;
              border: 1px solid #E5EEEB;
            ">
              <strong>Message:</strong>

              <p style="margin: 10px 0 0;">
                ${safeMessage}
              </p>
            </div>

            <hr style="
              border: 0;
              border-top: 1px solid #E5EEEB;
              margin: 28px 0;
            " />

            <p style="
              color: #687A76;
              font-size: 13px;
              margin: 0;
            ">
              This message was submitted through the EZ Arabic Academy
              contact form.
            </p>
          </div>
        `,
      }),
    });

    const data = await emailResponse.json();

    if (!emailResponse.ok) {
      console.error("Resend API error:", data);

      return res.status(500).json({
        success: false,
        message: "Unable to send your message.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Message sent successfully.",
    });
  } catch (error) {
    console.error("Contact API error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again.",
    });
  }
}