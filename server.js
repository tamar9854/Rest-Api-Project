import express from "express"
import chalk from "chalk"


const app = express()
const port = 8080






app.listen(port, () => console.log(chalk.bgBlueBright(`is listening on port ${port}`)))