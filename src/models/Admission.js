const mongoose = require("mongoose");

const admissionSchema = new mongoose.Schema(
    {
        studentName: {
            type: String,
            required: true,
            trim: true,
        },
        studentPhone: {
            type: String,
            required: true,
        },
        whatsappPhone: String,

        parentName: {
            type: String,
            required: true,
        },
        parentPhone: {
            type: String,
            required: true,
        },

        email: {
            type: String,
            lowercase: true,
            trim: true,
        },

        course: {
            type: String,
            required: true,
        },

        board: String,
        batch: String,

        mode: {
            type: String,
            default: "Offline Classroom",
        },

        message: String,
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Admission", admissionSchema);