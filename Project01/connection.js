const mongoose = require('mongoose');
// const url = 'mongodb://localhost:27017/myapp';
mongoose.set('strictQuery', true);
async   function connectToMongoDB(url) {
    try {
        await mongoose.connect(url);
        console.log('Connected to MongoDB');
    } catch (err) {
        console.error('Could not connect to MongoDB', err);
    }   
}

module.exports = connectToMongoDB;