import Apperror from "../../helpers/appError.js"
import *as cardDataservice from "./cardDataService.js"

export const createCard = async (card) => {
    try {
        card.bizNumber = await generateBizNumber()
        const newCard = await cardDataservice.createCardinDb(card)
        return newCard
    } catch (error) {
        throw new Apperror(error.message, error.httpCode || 500)
    }
}

export const getAllCards = async () => {
    try {
        const cards = await cardDataservice.getAllCardsinDb();
        return cards;
    } catch (error) {
        throw new Apperror(error.message, error.httpCode || 500)
    }

}

export const getAllmyCards = async (userId) => {
    try {
        const cards = await cardDataservice.getCardsbyUserinDb(userId)
        return cards
    } catch (error) {
        throw new Apperror(error.message, error.httpCode || 500)
    }
}

export const getCardbyId = async (id) => {
    try {
        const card = await cardDataservice.getCardbyIdinDb(id)
        return card

    } catch (error) {
        throw new Apperror(error.message, error.httpCode || 500)
    }

}

export const updateCard = async (cardId, card) => {
    try {
        const cardtoUpdate = await cardDataservice.updateCardinDb(cardId, card)
        return cardtoUpdate
    } catch (error) {
        throw new Apperror(error.message, error.httpCode || 500)
    }
}

export const toggleLikeCard = async (cardId, userId) => {
    try {
        const cardtoLike = await cardDataservice.toggleLikecardinDb(cardId, userId)
        return cardtoLike
    } catch (error) {
        throw new Apperror(error.message, error.httpCode || 500)
    }
}

export const deleteCard = async (cardId) => {
    try {
        const cardtoDelete = await cardDataservice.deleteCardinDb(cardId)
        return cardtoDelete
    } catch (error) {
        throw new Apperror(error.message, error.httpCode || 500)
    }
}

const generateBizNumber = async () => {

    let biznum = Math.floor(Math.random() * 9000000 + 1000000);
    while (await cardDataservice.hasCardbyBizNuminDb(biznum)) {
        biznum = Math.floor(Math.random() * 9000000 + 1000000);
    }
    return biznum
}