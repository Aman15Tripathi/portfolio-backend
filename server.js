import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("Backend is working!");
});

app.post("/send-mail", async (req, res) => {
    console.log("BODY:", req.body);
    const { name, email, message } = req.body;

    // ✅ validation
    if (!name || !email || !message) {
        return res.status(400).json({ success: false, error: "All fields required" });
    }

    try {
        // const transporter = nodemailer.createTransport({
        //   service: "gmail",
        //   auth: {
        //     user: process.env.EMAIL,
        //     pass: process.env.PASSWORD, // App password
        //   },
        // });

        const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 587,          // ✅ use 587 instead of 465
            secure: false,      // ✅ TLS (not SSL)
            auth: {
                user: process.env.EMAIL,
                pass: process.env.PASSWORD,
            },
        });

        await transporter.sendMail({
            from: `"Portfolio Contact" <${process.env.EMAIL}>`, // ✅ FIX (important)
            replyTo: email, // so you can reply directly
            to: process.env.EMAIL,
            subject: `Message from ${name}`,
            text: `
Name: ${name}
Email: ${email}

Message:
${message}
      `,
        });

        res.status(200).json({ success: true });
    } catch (error) {
        console.error("Mail Error:", error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Port
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));