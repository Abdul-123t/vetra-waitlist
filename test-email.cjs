require("dotenv").config();
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: process.env.SMTP_PORT === "465",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

async function run() {
  console.log("Verifying connection...");
  try {
    await transporter.verify();
    console.log("Connection verified.");
  } catch (err) {
    console.error("Verification failed:", err);
    return;
  }

  const adminEmail = process.env.ADMIN_EMAIL || "habdulsatar2@gmail.com";
  console.log("Attempting to send test email to:", adminEmail);
  const adminMailOptions = {
    from: process.env.EMAIL_FROM || "Veyra <habdulsatar2@gmail.com>",
    to: adminEmail,
    subject: `Test Admin Email`,
    html: `<p>Test email</p>`,
  };
  try {
    const adminInfo = await transporter.sendMail(adminMailOptions);
    console.log(`[EMAIL] Admin notification accepted for processing: ${adminEmail}. Message ID: ${adminInfo.messageId}`);
  } catch (adminEmailError) {
    console.error(`[EMAIL] Failed to send admin notification:`, adminEmailError.message);
  }
}
run();
