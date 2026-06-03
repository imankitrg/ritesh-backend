const axios = require("axios");

const GOOGLE_SHEET_URL = process.env.GOOGLE_SHEET_URL;

const addAdmissionToSheet = async (data) => {
    console.log("DATA SENT TO SHEET:");
    console.log(data);

    try {
        await axios.post(GOOGLE_SHEET_URL, {
            type: "Admissions",
            ...data
        });
    } catch (error) {
        console.error("Google Sheet Error:", error.message);
    }
};

const addDemoToSheet = async (data) => {
    try {
        await axios.post(GOOGLE_SHEET_URL, {
            type: "Demo",
            ...data
        });
    } catch (error) {
        console.error("Google Sheet Error:", error.message);
    }
};

module.exports = {
    addAdmissionToSheet,
    addDemoToSheet
};