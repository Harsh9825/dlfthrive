// // // backend/server.js
// // import express from 'express';
// // import cors from 'cors';
// // import { db } from './db.js';
// // import dotenv from 'dotenv';
// // dotenv.config();

// // const app = express();

// // app.use(cors());
// // app.use(express.json());

// // // Example route: Get all users
// // app.get('/api/users', (req, res) => {
// //   db.query('SELECT * FROM users', (err, results) => {
// //     if (err) return res.status(500).json({ error: err });
// //     res.json(results);
// //   });
// // });

// // // Example route: Add user
// // app.post('/api/users', (req, res) => {
// //   const { name, email } = req.body;
// //   db.query(
// //     'INSERT INTO users (name, email) VALUES (?, ?)',
// //     [name, email],
// //     (err, result) => {
// //       if (err) return res.status(500).json({ error: err });
// //       res.json({ message: 'User added successfully', id: result.insertId });
// //     }
// //   );
// // });

// // const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


// import express from 'express';
// import cors from 'cors';
// import mysql from 'mysql2';
// // import dotenv from 'dotenv';

// // dotenv.config();

// const app = express();
// app.use(cors());
// app.use(express.json());

// // Connect to MySQL
// const db = mysql.createConnection({
//   // host: process.env.DB_HOST,
//   // user: process.env.DB_USER,
//   // password: process.env.DB_PASSWORD,
//   // database: process.env.DB_NAME
//     host: 'localhost',
//     user: 'root',
//     database: 'delta_app',
//     password:'Harsh@12345'
// });

// db.connect(err => {
//   if (err) {
//     console.error('Database connection failed:', err);
//   } else {
//     console.log('Connected to MySQL database');
//   }
// });

// console.log(await db.execute("show databases"));
// // API endpoint to insert form data
// // app.post('/api/users', (req, res) => {
// //   const { name, email } = req.body;
// //   const sql = 'INSERT INTO users (name, email) VALUES (?, ?)';

// //   db.query(sql, [name, email], (err, result) => {
// //     if (err) {
// //       console.error('Error inserting data:', err);
// //       res.status(500).send('Error saving data');
// //     } else {
// //       res.status(200).send('Data saved successfully');
// //     }
// //   });
// // });

// // const PORT = 5000;
// // app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
//--------------------------------------------------------------------------------

import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import homeform from './routes/homeform.js';

const app = express();
const PORT = 5173;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use('/api/form', homeform);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
