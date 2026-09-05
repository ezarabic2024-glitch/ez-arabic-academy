import type { VercelRequest, VercelResponse } from "@vercel/node";

type TrialRequest = {
  fullName?: string;
  email?: string;
  whatsapp?: string;
  country?: string;
  countryCode?: string;
  course?: string;
  duration?: number;
};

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
      course,
      duration,
    }: TrialRequest = req.body;

    if (
      !fullName ||
      !email ||
      !whatsapp ||
      !country ||
      !course ||
      !duration
    ) {
      return res.status(400).json({
        success: false,
        message: "Please complete all required fields.",
      });
    }

    const apiKey = process.env.RESEND_API_KEY;

console.log(
  "RESEND_API_KEY status:",
  apiKey ? "AVAILABLE" : "MISSING"
);

    if (!apiKey) {
      console.error("RESEND_API_KEY is not configured.");

      return res.status(500).json({
        success: false,
        message: "Email service is not configured.",
      });
    }

    const fullWhatsApp = `${countryCode || ""}${whatsapp}`;

    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "EZ Arabic Academy <onboarding@resend.dev>",
        to: ["ezarabic2024@gmail.com"],
        subject: `New Free Trial Request — ${fullName}`,
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #18332F;">
            <h2 style="color: #087F78;">New Free Trial Request</h2>

            <p><strong>Full Name:</strong> ${fullName}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>WhatsApp:</strong> ${fullWhatsApp}</p>
            <p><strong>Country:</strong> ${country}</p>
            <p><strong>Course:</strong> ${course}</p>
            <p><strong>Trial Duration:</strong> ${duration} minutes</p>

            <hr style="border: 0; border-top: 1px solid #E5EEEB; margin: 24px 0;" />

            <p style="color: #687A76; font-size: 13px;">
              This request was submitted through the EZ Arabic Academy website.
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
        message: "Unable to send the trial request.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Trial request sent successfully.",
    });
  } catch (error) {
    console.error("Free trial API error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again.",
    });
  }
}