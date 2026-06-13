const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const dns = require("dns");

dns.setServers(['8.8.8.8', '8.8.4.4']);
dotenv.config();
const helloRoute = require("./routes/helloRoute");
const authRoute = require("./routes/authRoute");
const loginRoute = require("./routes/loginRoute");
const profileRoute = require("./routes/profileRoute");
const app = express();
app.use(express.json());

// Connect to MongoDB (non-blocking)
connectDB().catch(err => console.error("DB Error:", err));

//routes 
app.use("/api", helloRoute);
app.use("/api/auth", authRoute);
app.use("/api/user", loginRoute);
app.use("/api/profile", profileRoute);

const PORT = process.env.PORT || 5000;


app.listen(PORT, () => {
    console.log(`Server Running on port ${PORT}`);
});