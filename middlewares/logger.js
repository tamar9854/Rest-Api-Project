import morgan from "morgan"
import chalk from "chalk"


const logger = morgan((tokens, req, res) => {
    const date = new Date()
    const currentDate = date.toLocaleString("he")
    const line = [
        currentDate, tokens.method(req, res), tokens.url(req, res), tokens.status(req, res),
        tokens["response-time"](req, res)

    ].join(" ")
    if (tokens.status(req, res) >= 400) {
        return chalk.redBright(line)
    } else {
        chalk.greenBright(line)
    }
})

export default logger