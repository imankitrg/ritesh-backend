const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

const sendAdmissionNotification = async (data) => {
    await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER,
        subject: "🎓 New Admission Form Submitted",

        html: `
      <h2>New Admission Received</h2>

      <p><strong>Student:</strong> ${data.studentName}</p>
      <p><strong>Student Phone:</strong> ${data.studentPhone}</p>
      <p><strong>Parent:</strong> ${data.parentName}</p>
      <p><strong>Parent Phone:</strong> ${data.parentPhone}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Course:</strong> ${data.course}</p>
      <p><strong>Board:</strong> ${data.board}</p>
      <p><strong>Batch:</strong> ${data.batch}</p>
      <p><strong>Mode:</strong> ${data.mode}</p>
      <p><strong>Message:</strong> ${data.message}</p>
    `,
    });
};

const sendDemoRequestNotification = async (data) => {
    await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER,
        subject: "🎓 New Demo Request Form Submitted",

        html: `
      <h2>New Demo Request Received</h2>

      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Phone:</strong> ${data.phone}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Course:</strong> ${data.course}</p>
    `,
    });
};
module.exports = {
    sendAdmissionNotification,
    sendDemoRequestNotification
};