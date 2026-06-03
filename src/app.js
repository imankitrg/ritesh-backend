const express = require("express");
const cors = require("cors");

const demoRoutes = require("./routes/demoRoutes");
const admissionRoutes = require("./routes/admissionRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/demo", demoRoutes);
app.use("/api/admissions", admissionRoutes);

module.exports = app;