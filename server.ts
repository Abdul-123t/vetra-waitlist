import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { createClient } from "@libsql/client";
import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();

const db = createClient({
  url: process.env.DATABASE_URL || "file:veyra.db",
});

// Configure Nodemailer transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: process.env.SMTP_PORT === "465",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

async function initDB() {
  await db.execute(`
    CREATE TABLE IF NOT EXISTS waitlist (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      role TEXT NOT NULL,
      lookingFor TEXT NOT NULL,
      existingBuilding TEXT NOT NULL,
      buildingDescription TEXT,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      source TEXT,
      campaign TEXT
    )
  `);
}

async function startServer() {
  await initDB();
  
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Waitlist endpoint
  app.post("/api/waitlist", async (req, res) => {
    const { name, email, role, lookingFor, existingBuilding, buildingDescription, source, campaign } = req.body;
    console.log(`[WAITLIST] Processing waitlist submission for: ${email}`);

    try {
      if (!name || !email || !role || !lookingFor || !existingBuilding) {
        console.warn(`[WAITLIST] Failed validation for: ${email}`);
        return res.status(400).json({ error: "Missing required fields" });
      }

      await db.execute({
        sql: `INSERT INTO waitlist (name, email, role, lookingFor, existingBuilding, buildingDescription, source, campaign) 
              VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [name, email, role, lookingFor, existingBuilding, buildingDescription || null, source || null, campaign || null]
      });

      console.log(`[WAITLIST] Successfully added to database: ${email}`);

      // Send confirmation email
      if (process.env.SMTP_USER && process.env.SMTP_PASS) {
        console.log(`[EMAIL] Attempting to send confirmation email to: ${email}`);
        
        try {
          const mailOptions = {
            from: process.env.EMAIL_FROM || "Veyra <habdulsatar2@gmail.com>",
            to: email,
            subject: "You're on the list.",
            html: `
              <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol'; max-width: 600px; margin: 0 auto; padding: 40px 20px; background-color: #ffffff; color: #000000;">
                <div style="margin-bottom: 32px;">
                  <svg width="32" height="32" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" style="display: block;">
                    <path d="M10 10L20 30L30 10" stroke="#000000" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>
                
                <h1 style="font-size: 24px; font-weight: 700; letter-spacing: -0.02em; line-height: 1.2; margin-bottom: 24px; color: #09090b;">
                  You're on the list.
                </h1>
                
                <p style="font-size: 16px; line-height: 1.6; color: #52525b; margin-bottom: 32px;">
                  Hi ${name},<br><br>
                  Thank you for joining the Veyra early access waitlist. We're building Veyra with early builders like you to help find collaborators, form teams, and turn ideas into real projects.
                </p>
                
                <p style="font-size: 16px; line-height: 1.6; color: #52525b; margin-bottom: 40px;">
                  We'll reach out when early access opens and your invite is ready.
                </p>
                
                <hr style="border: none; border-top: 1px solid #e4e4e7; margin-bottom: 32px;" />
                
                <p style="font-size: 14px; color: #a1a1aa; font-weight: 500;">
                  Veyra<br>
                  Build together.
                </p>
              </div>
            `,
          };

          const info = await transporter.sendMail(mailOptions);
          console.log(`[EMAIL] User confirmation accepted for processing: ${email}. Message ID: ${info.messageId}`);
        } catch (emailError: any) {
          console.error(`[EMAIL] Failed to send confirmation email to ${email}:`, emailError.message);
          // We do not fail the request if the email fails, as the waitlist registration succeeded
        }

        // Attempt Admin Notification Email
        try {
          const adminEmail = process.env.ADMIN_EMAIL || "habdulsatar2@gmail.com";
          console.log(`[EMAIL] Attempting to send admin notification to: ${adminEmail}`);

          const adminMailOptions = {
            from: process.env.EMAIL_FROM || "Veyra <habdulsatar2@gmail.com>",
            to: adminEmail,
            subject: `New Waitlist Signup: ${name}`,
            html: `
              <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
                <h2>New Veyra Waitlist Signup</h2>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Role:</strong> ${role}</p>
                <p><strong>Looking For:</strong> ${lookingFor}</p>
                <p><strong>Building:</strong> ${existingBuilding}</p>
                <p><strong>Description:</strong> ${buildingDescription || "N/A"}</p>
              </div>
            `,
          };

          const adminInfo = await transporter.sendMail(adminMailOptions);
          console.log(`[EMAIL] Admin notification accepted for processing: ${adminEmail}. Message ID: ${adminInfo.messageId}`);
        } catch (adminEmailError: any) {
          console.error(`[EMAIL] Failed to send admin notification for ${email}:`, adminEmailError.message);
        }
      } else {
        console.log(`[EMAIL] Skipped sending emails for ${email}: SMTP credentials not configured in environment.`);
      }
      
      res.json({ success: true, message: "You're on the list." });
    } catch (error: any) {
      if (error.message && error.message.includes("UNIQUE constraint failed")) {
        console.log(`[WAITLIST] Duplicate registration attempt for: ${email}`);
        return res.status(409).json({ error: "already_registered" });
      }
      console.error(`[WAITLIST] Error processing submission for ${email}:`, error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
