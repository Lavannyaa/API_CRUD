const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(bodyParser.json());

mongoose.connect(
 "mongodb+srv://24104109_db_user:ZhkHUgqxYtz6XGf@cluster0.eacniys.mongodb.net/?appName=Cluster0"
)
.then(() => console.log("MongoDB Atlas Connected"))
.catch(err => console.log(err));

const itemRoutes = require('./routes/itemRoutes');

app.use('/api/items', itemRoutes);

app.listen(5000, () => {
    console.log("Server running on port 5000");
});

