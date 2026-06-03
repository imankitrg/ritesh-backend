require("dotenv").config();

const app = require("./src/app");
const connectDB = require("./src/config/db");
// const { sendAdmissionNotification } = require("./src/services/emailServices");

connectDB();

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to Ritesh Classes API",
    });
});

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
    // sendAdmissionNotification();
});