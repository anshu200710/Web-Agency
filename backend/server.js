const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const port = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// POST route to send email
app.post('/api/send-email', (req, res) => {
  const { name, email, message } = req.body;

  // Create a transporter object using Gmail service (or another email service)
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'anshu2007.dev@gmail.com', // Replace with your email
      pass: 'aiu3-4vbn-qwerty-dm34',
    },
  });

  // Setup email data
  const mailOptions = {
    from: email, // sender address
    to: 'anshu2007.dev@gmail.com', // receiver email address
    subject: 'New Contact Form Submission',
    text: `
      Name: ${name}
      Email: ${email}
      Message: ${message}
    `,
  };

  // Send email
  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.log(error);
      return res.status(500).json({ success: false, message: 'Failed to send message' });
    } else {
      console.log('Email sent: ' + info.response);
      return res.status(200).json({ success: true, message: 'Message sent successfully!' });
    }
  });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
