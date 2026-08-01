import { Handler } from "@netlify/functions";

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const RECIPIENT_EMAIL = "iansagabaen@gmail.com";

interface InquiryData {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}

const handler: Handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method not allowed" }),
    };
  }

  try {
    const data: InquiryData = JSON.parse(event.body || "{}");

    // Validate required fields
    if (!data.firstName || !data.lastName || !data.email || !data.message) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Missing required fields" }),
      };
    }

    if (!RESEND_API_KEY) {
      console.error("RESEND_API_KEY not configured");
      return {
        statusCode: 500,
        body: JSON.stringify({ error: "Email service not configured" }),
      };
    }

    // Send email via Resend
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "noreply@thesagafoundation.org",
        to: RECIPIENT_EMAIL,
        subject: `New Saga Foundation Inquiry from ${data.firstName} ${data.lastName}`,
        html: `
          <h2>New Scholarship Inquiry</h2>
          <p><strong>Name:</strong> ${data.firstName} ${data.lastName}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          <h3>Message:</h3>
          <p>${data.message.replace(/\n/g, "<br>")}</p>
          <hr>
          <p style="color: #999; font-size: 12px;">This message was sent from The Saga Foundation inquiry form at thesagafoundation.org</p>
        `,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error("Resend API error:", error);
      return {
        statusCode: 500,
        body: JSON.stringify({ error: "Failed to send email" }),
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true, message: "Email sent successfully" }),
    };
  } catch (error) {
    console.error("Function error:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Internal server error" }),
    };
  }
};

export { handler };
