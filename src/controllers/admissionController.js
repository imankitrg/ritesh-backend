const Admission = require("../models/Admission");
const {
    sendAdmissionNotification,
} = require("../services/emailServices");
const {
    addAdmissionToSheet
} = require("../services/googleSheetService");

const createAdmission = async (req, res) => {
    try {
        const admission = await Admission.create(req.body);

        // Send Email
        try {
            await sendAdmissionNotification(admission);
        } catch (err) {
            console.error("Email failed:", err.message);
        }

        // Save to Google Sheet
        await addAdmissionToSheet(req.body);


        res.status(201).json({
            success: true,
            message: "Admission form submitted successfully",
            data: admission,
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Something went wrong",
        });
    }
};

module.exports = {
    createAdmission,
};