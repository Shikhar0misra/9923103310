import express from "express";

import { fetchNotifications } from "../services/notificationService";

const router = express.Router();

router.get("/", async (_, res) => {
    try{
        const notifications= await fetchNotifications();

        res.status(200).json({
            success: true,
            count: notifications.length,
            notifications,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch notifications",
        });
    }
});

export default router;