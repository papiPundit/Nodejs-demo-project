const express = require('express');
const connectToMongoDB = require('./connection');
const userRoutes = require('./routes/user');

const app = express();
const PORT = 8000;
// const users = require('./MOCK_DATA.json');
const fs = require('fs');

connectToMongoDB('mongodb://localhost:27017/myapp').then(() => {
    console.log('MongoDB connection established');
}).catch((err) => {
    console.error('Failed to connect to MongoDB', err);
});

// app.use(express.json());

app.use(express.urlencoded({ extended: false }));

const logReqRes = require('./middlewares/index');

app.use(logReqRes('logs.txt'));

app.use((req, res, next) => {
 console.log("Hello from middleware ");
//  return res.end("Hello from middleware");
next();
});

app.use("/api/users",userRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});