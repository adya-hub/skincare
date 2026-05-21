import nodemailer from "nodemailer";

interface SendEmailArgs {
  to: string;
  subject: string;
  text: string;
  html?: string;
}

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_SERVER_HOST || "",
  port: parseInt(process.env.EMAIL_SERVER_PORT || "587"),
  auth: {
    user: process.env.EMAIL_SERVER_USER || "",
    pass: process.env.EMAIL_SERVER_PASSWORD || "",
  },
});

export const sendEmail = async ({ to, subject, text, html }: SendEmailArgs) => {
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM || '"Kynaraa Support" <support@kynaraa.com>',
      to,
      subject,
      text,
      html: html || text,
    });
    return info;
  } catch (error) {
    console.error("Nodemailer sendEmail error:", error);
    throw error;
  }
};
export default transporter;
