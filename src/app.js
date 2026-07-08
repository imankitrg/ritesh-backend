const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const demoRoutes = require("./routes/demoRoutes");
const admissionRoutes = require("./routes/admissionRoutes");
const authRoutes = require("./routes/auth.routes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.use("/api/demo", demoRoutes);
app.use("/api/admissions", admissionRoutes);
app.use("/api/auth", authRoutes);

module.exports = app;