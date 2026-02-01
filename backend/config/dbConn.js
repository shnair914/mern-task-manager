const mongoose = require('mongoose');

const DbConnect = async () => {
    try {
        await mongoose.connect(process.env.DATABASE_URI);
        console.log("Successfully connected to Database!");      
    } catch (error) {  
        console.log(error);
        process.exit(-1);
    }
}

module.exports = {DbConnect}