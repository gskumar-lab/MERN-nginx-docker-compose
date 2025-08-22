import express from "express";
import cors from "cors";
import records from "./routes/record.js";

const PORT = process.env.PORT || 5050;
const SERVICE_NAME = process.env.SERVICE_NAME || "backend";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/record", records);

// health/debug route
app.get("/whoami", (req, res) => {
  res.json({ service: SERVICE_NAME, port: PORT });
});

// start the Express server
app.listen(PORT, () => {
  console.log(`${SERVICE_NAME} listening on port ${PORT}`);
});
