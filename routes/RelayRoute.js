import express from "express";
import { AcknowledgeCommand, EspAlive, getCommand, RelayStuts, RelayTrigger } from "../controller/RelayControll.js";

const router = express.Router();

router.get("/command/:deviceId", getCommand);
router.post("/ack/:deviceId", AcknowledgeCommand);
router.post("/alive/:deviceId", EspAlive);


// This both Route use frontend 
router.post("/capture/:deviceId", RelayTrigger);
router.get("/status", RelayStuts);


export default router;