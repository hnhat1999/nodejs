const mongoose = require('mongoose');

async function connectDB() {
    try {
        mongoose.connect('mongodb://localhost:27017/education-dev')
        console.log('Kết nối thành công!')
    }
    catch (err) {
        console.error('Kết nối thất bại:', err);
    }
}
module.exports = { connectDB }

