import express from "express";
const app = express();

import bodyParser from 'body-parser'
app.use(bodyParser.json())

import session from "express-session"
app.use(express.json())


app.use(
    session({
        secret: "secret_key",
        saveUninitialized: false,
        resave: false,
        cookie: {
            maxAge: 60000 * 60 * 24 // a day in milliseconds
        }
    })
)

import cors from "cors";
app.use(cors());

import categories from "./routes/v1/categories.js";
import subcategories from "./routes/v1/subcategories.js";
import alternatives from "./routes/v1/alternatives.js";
import questions from "./routes/v1/questions.js";

const routes = [categories, subcategories, alternatives, questions];

routes.forEach(route => {
    app.use(route)
})

app.get("/health", (req, res) => {
    res.status(200).json({
        "StatusCode": res.statusCode,
        "StatusMessage": "API is working as well"
    })
})

const PORT = process.env.PORT || 3069;

app.listen(PORT, () => {
    console.log(`API initialized on port ${PORT}`)
});
