import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, business, website, service, budget, timeline, description, type } = body;

    if (!name || !email || !description) {
      return NextResponse.json(
        { error: "Name, email and description are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address." },
        { status: 400 }
      );
    }

    const subject = type === "assessment"
      ? "New Website Assessment Request"
      : "New Project Enquiry";

    const lines = [
      "<h2>" + subject + "</h2>",
      "<p><strong>Name:</strong> " + name + "</p>",
      "<p><strong>Email:</strong> " + email + "</p>",
    ];
    if (business) lines.push("<p><strong>Business:</strong> " + business + "</p>");
    if (website) lines.push("<p><strong>Website:</strong> " + website + "</p>");
    if (service) lines.push("<p><strong>Service:</strong> " + service + "</p>");
    if (budget) lines.push("<p><strong>Budget:</strong> " + budget + "</p>");
    if (timeline) lines.push("<p><strong>Timeline:</strong> " + timeline + "</p>");
    lines.push("<p><strong>Description:</strong></p>");
    lines.push("<p>" + description + "</p>");
    const html = lines.join("\n");

    const resendApiKey = process.env.RESEND_API_KEY;
    if (resendApiKey) {
      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + resendApiKey,
        },
        body: JSON.stringify({
          from: "Neoteric Creative Haus <onboarding@resend.dev>",
          to: "neotericcreativehaus@gmail.com",
          subject: subject,
          html: html,
        }),
      });

      if (!resendResponse.ok) {
        const errorData = await resendResponse.json();
        console.error("Resend error:", errorData);
        return NextResponse.json(
          { error: "Failed to send email. Please try again." },
          { status: 500 }
        );
      }
    } else {
      console.log("=== ENQUIRY RECEIVED (no email provider configured) ===");
      console.log("Subject:", subject);
      console.log("Name:", name);
      console.log("Email:", email);
      console.log("Business:", business);
      console.log("Service:", service);
      console.log("Description:", description);
      console.log("=====================================================");
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Enquiry error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
