const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

const sendAdmissionNotification = async (data) => {

    try {

        const res = await resend.emails.send({
            from: "onboarding@resend.dev",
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
        console.log("Email sent successfully", res);
    } catch (error) {
        console.error("Error sending email:", error);
    }
};

const sendDemoRequestNotification = async (data) => {
    try {
        const res = await resend.emails.send({
            from: "onboarding@resend.dev",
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
        console.log("Email sent successfully", res);
    } catch (error) {
        console.error("Error sending email:", error);
    }
};

module.exports = {
    sendAdmissionNotification,
    sendDemoRequestNotification
};