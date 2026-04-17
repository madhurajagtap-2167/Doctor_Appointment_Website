const nodemailer = require('nodemailer');

const sendBookingEmail = async (patientName, doctorName, date, time) => {
  try {
    // Generate test SMTP service account from ethereal.email
    let testAccount;
    try {
      testAccount = await nodemailer.createTestAccount();
    } catch (err) {
      console.error("Ethereal service unavailable, skipping email simulation:", err.message);
      return; 
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.ethereal.email",
      port: 587,
      secure: false, 
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
      connectionTimeout: 5000, // 5 second timeout
    });

    // send mail with defined transport object
    const info = await transporter.sendMail({
      from: '"HealthBook Appointments" <no-reply@healthbook.com>',
      to: "patient@example.com", 
      subject: `Appointment Confirmed - ${doctorName}`,
      text: `Hello ${patientName},\n\nYour appointment with ${doctorName} on ${date} at ${time} has been successfully confirmed!\n\nThank you for using HealthBook.`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #ddd; border-radius: 10px; max-width: 500px; margin: auto;">
          <h2 style="color: #3b82f6;">HealthBook</h2>
          <h3>🩺 Appointment Confirmed!</h3>
          <p>Hello <b>${patientName}</b>,</p>
          <p>Your appointment has been successfully scheduled. Here are the details:</p>
          <ul style="background: #f8fafc; padding: 15px 30px; border-radius: 8px;">
            <li><b>Doctor:</b> ${doctorName}</li>
            <li><b>Date:</b> ${date}</li>
            <li><b>Time:</b> ${time}</li>
          </ul>
          <p>Please arrive 10 minutes early. If you provided medical records, the doctor will review them beforehand.</p>
          <br/>
          <p>Stay Healthy,<br/><b>The HealthBook Team</b></p>
        </div>
      `,
    });

    console.log("📧 EMAIL SIMULATION LOGGED:", info.messageId);
  } catch (error) {
    console.error("Email notification bypassed due to service timeout/error:", error.message);
  }
};

module.exports = { sendBookingEmail };
