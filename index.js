import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import relayRouter from "./routes/RelayRoute.js";

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use("/api", relayRouter);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));