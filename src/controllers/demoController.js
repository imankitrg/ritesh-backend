const DemoRequest = require("../models/DemoRequest");
const {
    sendDemoRequestNotification,
} = require("../services/emailServices");
const {
    addDemoToSheet
} = require("../services/googleSheetService");

const createDemoRequest = async (req, res) => {
    try {
        const { name, email, phone, course } = req.body;

        const demo = await DemoRequest.create({
            name,
            email,
            phone,
            course,
        });

        // Send Email
        try {
            await sendDemoRequestNotification(demo);
        } catch (err) {
            console.error("Email failed:", err.message);
        }

        // Save to Google Sheet
        await addDemoToSheet(req.body);

        res.status(201).json({
            success: true,
            message: "Demo request submitted successfully",
            data: demo,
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
    createDemoRequest,
};