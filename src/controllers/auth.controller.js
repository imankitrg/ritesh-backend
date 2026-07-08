const authService = require("../services/auth.service");
const { setRefreshTokenCookie } = require("../utils/cookie");

const register = async (req, res) => {
    try {
        const user = await authService.register(req.body);

        return res.status(201).json({
            success: true,
            message: "User registered successfully.",
            data: user,
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

const login = async (req, res) => {
    try {
        const { accessToken, refreshToken } = await authService.login(req.body);

        // Set HttpOnly cookie
        setRefreshTokenCookie(res, refreshToken);

        // Send only access token
        return res.status(200).json({
            success: true,
            message: "User logged in successfully.",
            data: {
                accessToken,
            },
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

const getMe = async (req, res) => {
    try {
        const user = await authService.getMe(req.user.userId);

        return res.status(200).json({
            success: true,
            data: user,
        });
    } catch (error) {
        return res.status(404).json({
            success: false,
            message: error.message,
        });
    }
};

const refresh = async (req, res) => {
    try {
        const { accessToken, refreshToken } = await authService.refresh(req);

        setRefreshTokenCookie(res, refreshToken);

        return res.status(200).json({
            success: true,
            message: "Token refreshed successfully.",
            data: {
                accessToken,
            },
        });

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    register,
    login,
    getMe,
    refresh,
};