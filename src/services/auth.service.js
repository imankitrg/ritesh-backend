const bcrypt = require("bcrypt");
const User = require("../models/user.model");

const { setRefreshTokenCookie } = require("../utils/cookie");

const Session = require("../models/session.model");
const { generateAccessToken, generateRefreshToken, verifyRefreshToken } = require("../utils/jwt");

const { hashToken } = require("../utils/hash");

const register = async (userData) => {
    const { name, email, password } = userData;

    // Check existing user
    const existingUser = await User.findOne({ email });

    if (existingUser) {
        throw new Error("Email already exists.");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const user = await User.create({
        name,
        email,
        password: hashedPassword,
    });

    // Remove password before returning
    const userResponse = user.toObject();
    delete userResponse.password;

    return userResponse;
};

const login = async (userData) => {

    const { email, password } = userData;

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
        throw new Error("Invalid email or password.");
    }

    const isPasswordCorrect = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordCorrect) {
        throw new Error("Invalid email or password.");
    }

    const payload = {
        userId: user._id,
        role: user.role,
    };

    const accessToken = generateAccessToken(payload);

    const refreshToken = generateRefreshToken(payload);

    await Session.create({
        userId: user._id,
        refreshTokenHash: hashToken(refreshToken),
        expiresAt: new Date(
            Date.now() + 7 * 24 * 60 * 60 * 1000
        ),
    });


    return {
        accessToken,
        refreshToken,
    };
};


const getMe = async (userId) => {
    const user = await User.findById(userId).select("-password");

    if (!user) {
        throw new Error("User not found.");
    }

    return user;
};



const refresh = async (req) => {

    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
        throw new Error("Refresh token not found.");
    }

    const decoded = verifyRefreshToken(refreshToken);

    const hashedToken = hashToken(refreshToken);

    const session = await Session.findOne({
        refreshTokenHash: hashedToken,
    });

    if (!session) {
        throw new Error("Invalid session.");
    }

    const payload = {
        userId: decoded.userId,
        role: decoded.role,
    };

    const newAccessToken = generateAccessToken(payload);

    const newRefreshToken = generateRefreshToken(payload);

    session.refreshTokenHash = hashToken(newRefreshToken);

    session.lastUsedAt = new Date();

    session.expiresAt = new Date(
        Date.now() + 7 * 24 * 60 * 60 * 1000
    );

    await session.save();

    return {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
    };
};

module.exports = {
    register,
    login,
    getMe,
    refresh,
};