import express from "express";
import { PORT } from "./config/serverConfig.js";
import { sendBasicEmail } from "./services/email-service.js";
import { Log } from "./utils/Log.js";

const setupAndStartServer = () => {
  const app = express();

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.get("/reminder-service/health-check", (_, res) =>
    res.status(200).json({ check: true })
  );

  app.listen(PORT, async () => {
    Log.info(`Reminder Service - running on http://localhost:${PORT}`);
  });
};

setupAndStartServer();
