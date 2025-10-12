import express from "express"
import chalk from "chalk"
import cors from "cors"
import router from "./router/router.js"
import Apperror from "./helpers/appError.js"
import { connect } from "./DB/db.js"
import dotenv from "dotenv"
import logger from "./middlewares/logger.js"
dotenv.config()


const app = express()

app.use(express.json())

app.use(cors({
    origin: ["https://127.0.0.1:443", "http://127.0.0.1:5173"]
}))

app.use(logger)

app.use(router)

app.use((error, req, res, next) => {
    if (error instanceof Apperror) {
        res.status(error.httpCode).send(error.message)
    } else {
        res.status(500).send("internal server error")
    }
})





const port = process.env.PORT || 8080




app.listen(port, () => {
    console.log(chalk.bgBlueBright(`is listening on port ${port}`))
    connect()
})