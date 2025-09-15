const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); // <-- YEH LINE ZAROORI HAI

const app = express();

app.use(cors()); // <-- YEH LINE SABSE ZAROORI HAI
app.use(express.json());

// DB Config
const db = "mongodb+srv://tahirafatima770_db_user:<db_password>@cluster0.bbh2io1.mongodb.netjobBridgedb/?retryWrites=true&w=majority&appName=Cluster0"; // Make sure your string is here

// Connect to MongoDB
mongoose.connect(db)
    .then(() => console.log('MongoDB Connected...'))
    .catch(err => console.log(err));

// Use Routes
app.use('/api', require('./routes/auth'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));