import 'dotenv/config';
import express from "express";
import bodyParser from "body-parser";
import cors from "cors";

import AuthRouter from "./Routers/AuthRouter.js";
import ProductRouter from "./Routers/ProductRouter.js";

import "./Models/db.js";

const app = express();

const PORT = process.env.PORT || 8080;

app.get("/", (req, res) => {
    res.send("Welcome to the website");
});

app.use(bodyParser.json());
app.use(cors());

app.use("/auth", AuthRouter);
app.use("/products", ProductRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});