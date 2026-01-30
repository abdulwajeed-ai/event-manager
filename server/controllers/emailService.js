const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

exports.sendStatusMail = async (to, title, status) => {
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject: "College Event Update",
    html: `
      <h3>${title}</h3>
      <p>Status: <b>${status}</b></p>
      <p>Please login to dashboard for details.</p>
    `
  });
};
