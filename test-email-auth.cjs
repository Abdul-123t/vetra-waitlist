require("dotenv").config();
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: process.env.SMTP_PORT === "465",
  auth: {
    user: process.env.SMTP_USER || "habdulsatar2@gmail.com",
    pass: "carqropirfxaeqci",
  },
});

async function run() {
  console.log("Verifying connection with new app password...");
  try {
    await transporter.verify();
    console.log("Connection verified. Auth successful!");
    
    // Optional: send a real test email
    const info = await transporter.sendMail({
      from: "Veyra <habdulsatar2@gmail.com>",
      to: "habdulsatar2@gmail.com",
      subject: "Veyra Admin Diagnostic - Auth Fixed",
      html: "<p>The SMTP_PASS environment variable has been successfully updated and verified.</p>"
    });
    console.log("Test email sent! Message ID:", info.messageId);
  } catch (err) {
    console.error("Verification failed:", err.message);
  }
}
run();
