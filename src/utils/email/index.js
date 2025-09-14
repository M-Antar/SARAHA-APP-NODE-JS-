import nodemailer from "nodemailer";

export async function sendmail({ to, subject, html }) {
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
      user: process.env.EMAIL,
      pass: process.env.PASS,
    },
});

transporter.sendMail({
    from: '"Saraha-App" <mohamedantar372005@gmail.com>',
    to,
    subject,
    html
})
}
