import express from "express";
import { convertTextToSpeech } from "../controllers/voiceController.js";

const router = express.Router();

router.post("/speak", convertTextToSpeech);

export default router;