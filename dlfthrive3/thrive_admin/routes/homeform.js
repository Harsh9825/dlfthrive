import express from 'express';
import connection from '../connection.js';
import nodemailer from 'nodemailer';

const router = express.Router();

router.post('/submit', async (req, res) => {
  const { name, contact, email, company, city, location } = req.body;

  if (!name || !contact || !email || !company || !city || !location) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const sql = `INSERT INTO d_userse (name, contact, email, company, city, location) VALUES (?, ?, ?, ?, ?, ?)`;

  try {
    await connection.query(sql, [name, contact, email, company, city, location]);
    console.log('Data inserted successfully.');

    const transporter = nodemailer.createTransport({
      host: "email-smtp.ap-south-1.amazonaws.com",
      port: 465,
      secure: true,
      auth: {
        user: "AKIAXONH2HGCGVPBNDON",
        pass: "BAuce6W4YYlDJ75ee3lWI8zI33DfizKRb/fQuT+HKSy3",
      },
    });

    const mailOptions = {
      from: `"DLF Thrive Registration" <no-reply@iisindia.net>`,
      to: "support@iisindia.net",
      subject: "Registration Successful - DLF Experience",
      html: `
        <h3>Hi ${name},</h3>
        <p>Thank you for registering for the Thriving Experience at DLF.</p>
        <p><strong>Details:</strong></p>
        <ul>
          <li>Company: ${company}</li>
          <li>City: ${city}</li>
          <li>Location: ${location}</li>
        </ul>
        <p>We’ll reach out to you soon!</p>
        <br>
        <p>— The DLF Team</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log('Email sent successfully.');

    res.status(200).json({ message: 'Form submitted & email sent successfully!' });
  } catch (err) {
    console.error('Error:', err);
    res.status(500).json({ error: 'Database or email error' });
  }
});

export default router;
