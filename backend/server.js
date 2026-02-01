const express = require('express');
require('dotenv').config()
const path = require('path');
const app = express();
const mainRouter  = require('./routes/root');
const { logger } = require('./middleware/logger');
const { errorHandler } = require('./middleware/errorHandler');
const cors = require('cors');
const { corsOptions } = require('./config/corsOptions');
const cookieParser = require('cookie-parser');
const { DbConnect } = require('./config/dbConn');
const mongoose = require('mongoose');
const { logEvents } = require('./middleware/logger');
const userRoute = require('./routes/userRoutes');
const noteRoute = require('./routes/noteRoutes');
const authRoute = require('./routes/authRoutes')

DbConnect();
app.use(logger);
app.use(express.json());
app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.urlencoded({ extended: false}));
app.use('/', express.static(path.join(__dirname, 'public')));
app.use('/auth', authRoute);
app.use('/users', userRoute);
app.use('/notes', noteRoute);

app.get('/', mainRouter);
app.all('*splat', (req, res) => {
    res.status(404);
    if (req.accepts('html')){
        res.sendFile(path.join(__dirname, 'views', '404.html'))
    } else if (req.accepts('json')){
        res.json({ message: "404 not found"} );
    }
    else{
        res.type('txt').send('404 not found');
    }

})

app.use(errorHandler);
const port = process.env.PORT || 8000;

mongoose.connection.once('open', () => {
    console.log('Connected to MongoDb');
    app.listen(port, () => console.log(`App running on port ${port}`));
});

mongoose.connection.on('error', err => {
    console.log(err);
    logEvents(`${err.no}: ${err.code}\t${err.syscall}\t${err.hostname}`, 
        'mongoErrLog.log'
    )
})

