import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const escapeHtml = (value: string) =>
    value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

export async function POST(req: NextRequest) {
    try {
        const resendApiKey = process.env.RESEND_API_KEY;

        if (!resendApiKey) {
            return NextResponse.json(
                { error: "RESEND_API_KEY is not configured on the server." },
                { status: 500 }
            );
        }

        const resend = new Resend(resendApiKey);
        const body = await req.json();
        const { name, email, interest, q1, q2, q3, message } = body;

        // Validation
        if (!name || !email || !interest || !message) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        const interestLabels: Record<string, string> = {
            investor: "Investor",
            "co-founder": "Co-founder",
            "team-member": "Team Member",
            "managing-affairs": "Managing Affairs",
            "defence-veteran": "Defence Veteran",
            others: "Others",
        };

        const questionSets: Record<string, string[]> = {
            investor: ["What interests you most about investing in this above mission?"],
            "co-founder": [
                "Why do you want to be a part of defence technology Company ?",
                "What specific expertise or skills do you bring that align with defence technology innovation?",
                "Are you willing to commit full-time and take long-term risks to build this mission?",
            ],
            "team-member": [
                "What motivates you to join a defence-tech startup at this stage?",
                "What specific expertise or skills do you bring that align with above innovation mission?",
                "Describe a challenging problem you worked on and how you solved it?",
            ],
            "defence-veteran": ["How would you like to contribute to this above mission?"],
            others: ["How would you like to contribute to this above mission?"],
        };

        const answers = [q1, q2, q3];
        const questionsHtml = (questionSets[interest] || [])
            .map((question, index) => {
                const answer = answers[index]?.trim() || "Not answered";
                return `
                    <tr>
                        <td style="padding: 0 0 16px 0;">
                            <div style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.12); border-radius: 14px; padding: 18px;">
                                <p style="margin: 0 0 8px 0; font-family: Cinzel, Georgia, serif; font-size: 12px; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: rgba(255,255,255,0.72);">Question ${index + 1}</p>
                                <p style="margin: 0 0 10px 0; font-size: 15px; line-height: 1.8; font-weight: 300; color: #ffffff;">${escapeHtml(question)}</p>
                                <p style="margin: 0; font-size: 15px; line-height: 1.8; font-weight: 300; color: rgba(255,255,255,0.82);">${escapeHtml(answer)}</p>
                            </div>
                        </td>
                    </tr>
                `;
            })
            .join("");

        const safeName = escapeHtml(name);
        const safeEmail = escapeHtml(email);
        const safeInterest = escapeHtml(interestLabels[interest] || interest);
        const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

        const htmlContent = `
            <div style="margin: 0; padding: 0; background: #000000;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background: #000000; padding: 32px 12px; font-family: Montserrat, Arial, sans-serif;">
                    <tr>
                        <td align="center">
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 680px; background: #050505; border-radius: 20px; overflow: hidden; border: 1px solid rgba(255,255,255,0.14); box-shadow: 0 0 0 1px rgba(255,255,255,0.04) inset;">
                                <tr>
                                    <td style="padding: 34px 32px 28px; background:
                                        radial-gradient(circle at top left, rgba(255,255,255,0.08), transparent 34%),
                                        linear-gradient(180deg, #0a0a0a 0%, #030303 100%);
                                        border-bottom: 1px solid rgba(255,255,255,0.12);">
                                        <p style="margin: 0 0 14px 0; font-family: Cinzel, Georgia, serif; font-size: 12px; letter-spacing: 0.34em; text-transform: uppercase; color: rgba(255,255,255,0.78);">Join The Mission</p>
                                        <h1 style="margin: 0; font-family: Cinzel, Georgia, serif; font-size: 32px; line-height: 1.2; font-weight: 600; color: #ffffff; letter-spacing: 0.08em; text-transform: uppercase;">New Connect Submission</h1>
                                        <p style="margin: 14px 0 0 0; font-size: 15px; line-height: 1.8; font-weight: 300; color: rgba(255,255,255,0.78);">A new enquiry was submitted from the Bharat Smart PPE website contact section.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding: 28px 32px 8px 32px; background:
                                        linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01));">
                                        <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                                            <tr>
                                                <td style="padding: 0 0 16px 0;">
                                                    <div style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.12); border-radius: 16px; padding: 22px;">
                                                        <p style="margin: 0 0 12px 0; font-family: Cinzel, Georgia, serif; font-size: 12px; font-weight: 600; letter-spacing: 0.22em; text-transform: uppercase; color: rgba(255,255,255,0.72);">Contact Details</p>
                                                        <p style="margin: 0 0 8px 0; font-size: 15px; line-height: 1.8; font-weight: 300; color: #ffffff;"><strong style="font-weight: 600;">Name:</strong> ${safeName}</p>
                                                        <p style="margin: 0 0 8px 0; font-size: 15px; line-height: 1.8; font-weight: 300; color: #ffffff;"><strong style="font-weight: 600;">Email:</strong> <a href="mailto:${safeEmail}" style="color: #ffffff; text-decoration: underline; text-underline-offset: 3px;">${safeEmail}</a></p>
                                                        <p style="margin: 0; font-size: 15px; line-height: 1.8; font-weight: 300; color: #ffffff;"><strong style="font-weight: 600;">Interest:</strong> ${safeInterest}</p>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style="padding: 0 0 16px 0;">
                                                    <div style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.12); border-radius: 16px; padding: 22px;">
                                                        <p style="margin: 0 0 12px 0; font-family: Cinzel, Georgia, serif; font-size: 12px; font-weight: 600; letter-spacing: 0.22em; text-transform: uppercase; color: rgba(255,255,255,0.72);">Brief Message</p>
                                                        <p style="margin: 0; font-size: 15px; line-height: 1.9; font-weight: 300; color: rgba(255,255,255,0.88);">${safeMessage}</p>
                                                    </div>
                                                </td>
                                            </tr>
                                            ${questionsHtml ? `
                                            <tr>
                                                <td style="padding: 0 0 4px 0;">
                                                    <p style="margin: 0 0 12px 0; font-family: Cinzel, Georgia, serif; font-size: 12px; font-weight: 600; letter-spacing: 0.22em; text-transform: uppercase; color: rgba(255,255,255,0.72);">Questionnaire Responses</p>
                                                </td>
                                            </tr>
                                            ${questionsHtml}
                                            ` : ""}
                                        </table>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding: 0 32px 28px 32px;">
                                        <div style="border-top: 1px solid rgba(255,255,255,0.12); padding-top: 18px; font-size: 12px; line-height: 1.8; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(255,255,255,0.46);">
                                            Sent from the Bharat Smart PPE website connect section.
                                        </div>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                </table>
            </div>
        `;

        const textContent = [
            "New Connect Form Submission - Bharat Smart PPE",
            "",
            `Name: ${name}`,
            `Email: ${email}`,
            `Interest: ${interestLabels[interest] || interest}`,
            "",
            "Brief Message:",
            message,
            "",
            ...(questionSets[interest] || []).flatMap((question, index) => [
                `Question ${index + 1}: ${question}`,
                `Answer: ${answers[index]?.trim() || "Not answered"}`,
                "",
            ]),
        ].join("\n");

        const autoReplyHtml = `
            <div style="margin: 0; padding: 0; background: #000000;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background: #000000; padding: 32px 12px; font-family: Montserrat, Arial, sans-serif;">
                    <tr>
                        <td align="center">
                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 680px; background: #050505; border-radius: 20px; overflow: hidden; border: 1px solid rgba(255,255,255,0.14); box-shadow: 0 0 0 1px rgba(255,255,255,0.04) inset;">
                                <tr>
                                    <td style="padding: 34px 32px 28px; background:
                                        radial-gradient(circle at top left, rgba(255,255,255,0.08), transparent 34%),
                                        linear-gradient(180deg, #0a0a0a 0%, #030303 100%);
                                        border-bottom: 1px solid rgba(255,255,255,0.12);">
                                        <p style="margin: 0 0 14px 0; font-family: Cinzel, Georgia, serif; font-size: 12px; letter-spacing: 0.34em; text-transform: uppercase; color: rgba(255,255,255,0.78);">Bharat Smart PPE</p>
                                        <h1 style="margin: 0; font-family: Cinzel, Georgia, serif; font-size: 30px; line-height: 1.2; font-weight: 600; color: #ffffff; letter-spacing: 0.08em; text-transform: uppercase;">We Received Your Message</h1>
                                        <p style="margin: 14px 0 0 0; font-size: 15px; line-height: 1.8; font-weight: 300; color: rgba(255,255,255,0.78);">Thank you for reaching out through our Connect section. Your message is now with our team.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding: 28px 32px 8px 32px; background:
                                        linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01));">
                                        <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                                            <tr>
                                                <td style="padding: 0 0 16px 0;">
                                                    <div style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.12); border-radius: 16px; padding: 22px;">
                                                        <p style="margin: 0 0 12px 0; font-family: Cinzel, Georgia, serif; font-size: 12px; font-weight: 600; letter-spacing: 0.22em; text-transform: uppercase; color: rgba(255,255,255,0.72);">Hello ${safeName}</p>
                                                        <p style="margin: 0 0 14px 0; font-size: 15px; line-height: 1.9; font-weight: 300; color: rgba(255,255,255,0.88);">We appreciate your interest in Bharat Smart PPE. We have received your submission and will review it shortly.</p>
                                                        <p style="margin: 0; font-size: 15px; line-height: 1.9; font-weight: 300; color: rgba(255,255,255,0.88);">If your enquiry needs a response, our team will get back to you using this email address.</p>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style="padding: 0 0 16px 0;">
                                                    <div style="background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.12); border-radius: 16px; padding: 22px;">
                                                        <p style="margin: 0 0 12px 0; font-family: Cinzel, Georgia, serif; font-size: 12px; font-weight: 600; letter-spacing: 0.22em; text-transform: uppercase; color: rgba(255,255,255,0.72);">Submission Summary</p>
                                                        <p style="margin: 0 0 8px 0; font-size: 15px; line-height: 1.8; font-weight: 300; color: #ffffff;"><strong style="font-weight: 600;">Interest:</strong> ${safeInterest}</p>
                                                        <p style="margin: 0; font-size: 15px; line-height: 1.9; font-weight: 300; color: rgba(255,255,255,0.88);">${safeMessage}</p>
                                                    </div>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding: 0 32px 28px 32px;">
                                        <div style="border-top: 1px solid rgba(255,255,255,0.12); padding-top: 18px; font-size: 12px; line-height: 1.8; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(255,255,255,0.46);">
                                            This is an automated acknowledgement from Bharat Smart PPE.
                                        </div>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                </table>
            </div>
        `;

        const autoReplyText = [
            `Hello ${name},`,
            "",
            "Thank you for reaching out to Bharat Smart PPE Mission.",
            "We have received your Connect form submission and our team will review it shortly.",
            "",
            `Interest: ${interestLabels[interest] || interest}`,
            `Message: ${message}`,
            "",
            "This is an automated acknowledgement email.",
        ].join("\n");

        const { error } = await resend.emails.send({
            from: "Bharat Smart PPE <onboarding@resend.dev>",
            to: ["guddelasrihari@gmail.com"],
            replyTo: email,
            subject: `[Bharat Smart PPE] New ${interestLabels[interest] || "Contact"} Inquiry from ${name}`,
            html: htmlContent,
            text: textContent,
        });

        if (error) {
            console.error("Resend send error:", error);
            return NextResponse.json(
                { error: error.message || "Resend failed to send the message." },
                { status: 502 }
            );
        }

        const { error: autoReplyError } = await resend.emails.send({
            from: "Bharat Smart PPE <onboarding@resend.dev>",
            to: [email],
            subject: "We received your Bharat Smart PPE enquiry",
            html: autoReplyHtml,
            text: autoReplyText,
        });

        if (autoReplyError) {
            console.error("Resend auto-reply error:", autoReplyError);
            return NextResponse.json(
                {
                    success: true,
                    autoReplySent: false,
                    warning:
                        autoReplyError.message ||
                        "Your message was saved, but the auto-reply email could not be sent.",
                },
                { status: 200 }
            );
        }

        return NextResponse.json({ success: true, autoReplySent: true });
    } catch (error) {
        console.error("Contact form error:", error);
        return NextResponse.json(
            { error: "Failed to send message" },
            { status: 500 }
        );
    }
}
