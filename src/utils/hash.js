const crypto = require("crypto");
const Session = require("../models/session.model");

const hashToken = (token) => {
    return crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");
};

const hashedToken = hashToken(refreshToken);

const session = Session.findOne({
    refreshTokenHash: hashedToken,
});

module.exports = {
    hashToken,
};