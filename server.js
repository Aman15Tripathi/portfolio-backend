// import express from "express";
// import nodemailer from "nodemailer";
// import cors from "cors";
// import dotenv from "dotenv";

// dotenv.config();

// const app = express();

// app.use(cors());
// app.use(express.json());

// app.post("/send-mail", async (req, res) => {
//     const { name, email, message } = req.body;

//     try {
//         const transporter = nodemailer.createTransport({
//             service: "gmail",
//             auth: {
//                 user: process.env.EMAIL,
//                 pass: process.env.PASSWORD,
//             },
//         });

//         await transporter.sendMail({
//             from: email,
//             to: process.env.EMAIL,
//             subject: `Message from ${name}`,
//             text: message,
//         });

//         res.status(200).json({ success: true });
//     } catch (error) {
//         console.log(error); 
//         res.status(500).json({ success: false });

//     }
// });

// app.listen(5000, () => console.log("Server running on port 5000"));




import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Root route (check karne ke liye ki server live hai ya nahi)
app.get("/", (req, res) => {
    res.send("Backend is working!");
});

app.post("/send-mail", async (req, res) => {
    const { name, email, message } = req.body;

    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL,
                pass: process.env.PASSWORD, // Use "App Password" here
            },
        });

        await transporter.sendMail({
            from: email,
            to: process.env.EMAIL,
            subject:`Message from ${ name }`,
            text: `From: ${ email }\n\n${ message }`,
        });

res.status(200).json({ success: true });
    } catch (error) {
    console.error("Mail Error:", error);
    res.status(500).json({ success: false, error: error.message });
}
});

// Dynamic Port for Render
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${ PORT }`));