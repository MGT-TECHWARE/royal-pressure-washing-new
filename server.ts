import express from "express";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

// Serve the built frontend in production
app.use(express.static(path.join(__dirname, "dist")));

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

// Verify the transporter on startup
transporter.verify().then(() => {
  console.log("Gmail SMTP connection verified");
}).catch((err) => {
  console.error("Gmail SMTP connection failed:", err.message);
});

app.post("/api/contact", async (req, res) => {
  const { name, phone, email, service, message } = req.body;

  if (!name || !phone || !email || !service) {
    res.status(400).json({ error: "Missing required fields" });
    return;
  }

  const serviceLabels: Record<string, string> = {
    roof: "Roof Cleaning",
    driveway: "Driveway Cleaning",
    patio: "Patio & Deck",
    sidewalk: "Sidewalk & Walkway",
    "house-wash": "House Wash",
    fence: "Fence Cleaning",
    other: "Other",
  };

  const mailOptions = {
    from: `"Royal Pressure Washing Website" <${process.env.GMAIL_USER}>`,
    to: process.env.GMAIL_USER,
    replyTo: email,
    subject: `New Quote Request from ${name}`,
    html: `
      <h2>New Quote Request</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 500px;">
        <tr><td style="padding: 8px; font-weight: bold;">Name:</td><td style="padding: 8px;">${name}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">Phone:</td><td style="padding: 8px;">${phone}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">Email:</td><td style="padding: 8px;">${email}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">Service:</td><td style="padding: 8px;">${serviceLabels[service] ?? service}</td></tr>
        ${message ? `<tr><td style="padding: 8px; font-weight: bold; vertical-align: top;">Message:</td><td style="padding: 8px;">${message}</td></tr>` : ""}
      </table>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ success: true });
  } catch (err) {
    console.error("Failed to send email:", err);
    res.status(500).json({ error: "Failed to send email" });
  }
});

// Catch-all: serve frontend for any non-API route
app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
