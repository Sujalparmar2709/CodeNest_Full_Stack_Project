import express from 'express';
import dotenv from 'dotenv';
import rout from "./routes/routes.js";

const app = express();

dotenv.config();

app.use("/api", rout);

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`);
});