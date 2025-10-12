import *as cardService from "../services/cardService.js"
import { isAdmin, auth } from '../../auth/services/authService.js'
import express from "express"
import Apperror from "../../helpers/appError.js"

const router = express.Router()

router.get("/", async (req, res) => {
    try {
        const cardsList = await cardService.getAllCards()
        res.send(cardsList)
    } catch (error) {
        if (error instanceof Apperror) {
            res.status(error.httpCode).send(error.message)
        } else {
            res.status(500).send(error.message)
        }

    }
})

router.get("/my-cards", auth, async (req, res) => {
    try {
        const myCards = await cardService.getAllmyCards(req.user._id)
        res.send(myCards)
    } catch (error) {
        if (error instanceof Apperror) {
            res.status(error.httpCode).send(error.message)
        } else {
            res.status(500).send(error.message)
        }
    }
})

router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params
        const card = await cardService.getCardbyId(id)
        res.send(card)
    } catch (error) {
        if (error instanceof Apperror) {
            res.status(error.httpCode).send(error.message)
        } else {
            res.status(500).send(error.message)
        }

    }
})

router.post("/", auth, async (req, res) => {
    try {
        if (req.user.isBusiness == true) {
            const { card } = req.body
            card.user_id = req.user._id
            const create = await cardService.createCard(card)
            res.send(create)
        } else { res.status(403).send("only Bizusers can upload cards") }
    } catch (error) {
        if (error instanceof Apperror) {
            res.status(error.httpCode).send(error.message)
        } else {
            res.status(500).send(error.message)
        }
    }
})

router.put("/:id", auth, async (req, res) => {
    try {
        const { card } = req.body
        const { id } = req.params
        const existCard = await cardService.getCardbyId(id)
        if (req.user._id == existCard.user_id) {
            const updatedCard = await cardService.updateCard(id, card)
            res.send(updatedCard).status(200)
        } else { res.send("The card does not match the user").status(403) }
    } catch (error) {
        if (error instanceof Apperror) {
            res.status(error.httpCode).send(error.message)
        } else {
            res.status(500).send(error.message)
        }

    }
})

router.patch("/:id", auth, async (req, res) => {
    try {
        const { id } = req.params
        const card = await cardService.toggleLikeCard(id, req.user._id)
        res.send(card).status(200)
    } catch (error) {
        if (error instanceof Apperror) {
            res.status(error.httpCode).send(error.message)
        } else {
            res.status(500).send(error.message)
        }

    }
})

router.delete("/:id", auth, async (req, res) => {
    try {
        const { id } = req.params
        const existCard = await cardService.getCardbyId(id)

        if (req.user.isAdmin == true || req.user._id == existCard.user_id) {
            const card = await cardService.deleteCard(id)
            res.send(card).status(200)

        } else { res.status(403).send("You dont have permissions to delete card") }
    } catch (error) {
        if (error instanceof Apperror) {
            res.status(error.httpCode).send(error.message)
        } else {
            res.status(500).send(error.message)
        }
    }
})


export default router
