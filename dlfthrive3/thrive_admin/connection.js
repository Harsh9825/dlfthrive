// import express from 'express';
// import mysql from 'mysql2/promise';
// import cors from 'cors';

// const app = express();
// app.use(cors());
// app.use(express.json());

// let connection;
// if (process.env.NODE_ENV === 'production') {
//   connection = await mysql.createConnection({
//     host: 'localhost',
//     user: 'admin_dlfthrive',
//     password: '$5MhNdafgdEy$d54',
//     database: 'admin_dlfthrive'
//   });
// } else {
//   connection = await mysql.createConnection({
//     host: 'localhost',
//     user: 'root',
//     password: 'Harsh@12345',
//     database: 'dlfs'
//   });
// }


//   console.log("connection successful");

//   console.log(await connection.execute("show databases"));

// export default connection;