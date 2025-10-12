import express from "express"
import controllerCards from "../cards/routes/cardController.js"
import controllerUsers from "../users/routes/userController.js"


const router = express.Router()

router.use("/cards", controllerCards)
router.use("/users", controllerUsers)



export default router