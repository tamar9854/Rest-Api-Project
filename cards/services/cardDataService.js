import Apperror from "../../helpers/appError.js";
import Card from "../models/Card.js";

export const getAllCardsinDb = async () => {
    try {
        const cards = await Card.find()
        return cards

    } catch (error) {
        throw new Apperror("internal server error", 500)

    }
}

export const getCardsbyUserinDb = async (id) => {
    try {
        const cards = await Card.find({ user_id: id })
        return cards
    } catch (error) {
        throw new Apperror("internal server error", 500)
    }

}

export const getCardbyIdinDb = async (id) => {
    try {
        const card = await Card.findById(id)
        if (!card) {
            throw new Apperror("we couldn't find this card", 404)
        }
        return card

    } catch (error) {
        throw new Apperror(error.message, error.httpCode || 500)
    }

}
export const hasCardbyBizNuminDb = async (bizNum) => {
    try {
        const card = await Card.findOne({ bizNumber: bizNum })
        if (!card) {
            return false
        }
        return true

    } catch (error) {
        throw new Apperror(error.message, 500)
    }

}

export const createCardinDb = async (card) => {
    try {
        const newCard = new Card(card)
        await newCard.save()
        return newCard
    } catch (error) {
        if (error.code === 11000 && error.keyPattern.bizNumber) {
            throw new Apperror("Biznumber Already exists", 400)
        }
        if (error.code === 11000 && error.keyPattern.email) {
            throw new Apperror("Email Already exists", 400)
        }

        if (error.name == "ValidationError") {
            const errors = Object.values(error.errors).map((e) => e.message).join(",")
            throw new Apperror("the Following validation Errors" + errors, 400)
        }
        if (error.name == "MongoNetworkError" || error.message.includes("ECONNREFUSED")) {
            throw new Apperror("Couldn't connect to Database", 500)
        }
        throw new Apperror("Unable to create card", 500)
    }

}

export const updateCardinDb = async (id, card) => {
    try {
        const cardtoUpdate = await Card.findByIdAndUpdate(id, card, { new: true })
        return cardtoUpdate
    } catch (error) {
        if (error.name == "ValidationError") {
            const errors = Object.values(error.errors).map((e) => e.message).join(",")
            throw new Apperror("the Following validation Errors" + errors, 400)
        }
        if (error.name == "MongoNetworkError" || error.message.includes("ECONNREFUSED")) {
            throw new Apperror("Couldn't connect to Database", 500)
        }
        throw new Apperror("Unable to create user", 500)
    }


}

export const toggleLikecardinDb = async (cardId, userId) => {
    try {
        const card = await Card.findById(cardId)
        if (!userId) {
            throw new Apperror("Invalid user id", 400)
        }
        if (!card) {
            throw new Apperror("We couldn't Find this card", 404)
        }

        const index = card.likes.findIndex((u) => u == userId)
        if (index > -1) {
            card.likes.splice(index, 1)
        } else { card.likes.push(userId) }
        const updatedCard = await card.save()
        return updatedCard;
    } catch (error) {
        if (error.name == "MongoNetworkError" || error.message.includes("ECONNREFUSED")) {
            throw new Apperror("Couldn't connect to Database", 500)
        } else { throw new Apperror(error.message, error.httpCode || 500) }
    }


}

export const deleteCardinDb = async (id) => {
    try {
        const card = await Card.findByIdAndDelete(id)
        return card
    } catch (error) {
        if (error.name == "MongoNetworkError" || error.message.includes("ECONNREFUSED")) {
            throw new Apperror("Couldn't connect to Database", 500)
        }
        throw new Apperror("couldn't find card with this id", 404)
    }

}
