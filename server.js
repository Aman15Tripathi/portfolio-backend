import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.post("/send-mail", async (req, res) => {
    const { name, email, message } = req.body;

    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL,
                pass: process.env.PASSWORD,
            },
        });

        await transporter.sendMail({
            from: email,
            to: process.env.EMAIL,
            subject: `Message from ${name}`,
            text: message,
        });

        res.status(200).json({ success: true });
    } catch (error) {
        console.log(error); 
        res.status(500).json({ success: false });
       
    }
});

app.listen(5000, () => console.log("Server running on port 5000"));