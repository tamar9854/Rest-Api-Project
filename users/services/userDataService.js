import Apperror from "../../helpers/appError.js";
import User from "../models/User.js";


export const getAllUsersfromDb = async () => {
    try {
        const users = await User.find()
        return users
    } catch (error) {
        if (error.name == "MongoNetworkError" || error.message.includes("ECONNREFUSED")) {
            throw new Apperror("Couldn't connect to Database", 500)
        }
        throw new Apperror("Unknown Error", 500)
    }

}

export const getUserbyIdfromDb = async (id) => {
    try {
        const user = await User.findById(id)
        if (!user) {
            throw new Apperror("user not found", 404)
        }
        return user
    } catch (error) {

        if (error.name == "MongoNetworkError" || error.message.includes("ECONNREFUSED")) {
            throw new Apperror("Couldn't connect to Database", 500)
        }
        throw new Apperror(error.message.toString(), error.httpCode || 500)
    }

}

export const getUserbyEmailinDb = async (email) => {
    try {
        const user = await User.findOne({ email })
        return user

    } catch (error) {
        if (error.name == "MongoNetworkError" || error.message.includes("ECONNREFUSED")) {
            throw new Apperror("Couldn't connect to Database", 500)
        }

        throw new Apperror("We couldn't find any user that match this email", 404)

    }
}

export const createUserinDb = async (user) => {
    try {
        const newUser = new User(user)
        const userforDb = await newUser.save()
        return userforDb

    } catch (error) {
        if (error.code === 11000 && error.keyPattern.email) {
            throw new Apperror("Email Already exists", 400)

        } if (error.name == "ValidationError") {
            const errors = Object.values(error.errors).map((e) => e.message).join(",")
            throw new Apperror("the Following validation Errors" + errors, 400)
        }
        if (error.name == "MongoNetworkError" || error.message.includes("ECONNREFUSED")) {
            throw new Apperror("Couldn't connect to Database", 500)
        }
        throw new Apperror("Unable to create user", 500)
    }

}

export const updateUserfromDb = async (id, user) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(id, user, { new: true })
        return updatedUser

    } catch (error) {
        if (error.name == "MongoNetworkError" || error.message.includes("ECONNREFUSED")) {
            throw new Apperror("Couldn't connect to Database", 500)
        } if (error.name == "ValidationError") {
            const errors = Object.values(error.errors).map((e) => e.message).join(",")
            throw new Apperror("the Following validation Errors" + errors, 400)

        } throw new Apperror("Unable to update user", 500)
    }
}

export const deleteUserfromDb = async (id) => {
    try {
        const user = await User.findByIdAndDelete(id)
        return user
    } catch (error) {
        if (error.name == "MongoNetworkError" || error.message.includes("ECONNREFUSED")) {
            throw new Apperror("Couldn't connect to Database", 500)
        } throw new Apperror("Unable to delete user", 500)

    }
}

export const changeBizstatus = async (id) => {
    try {
        const user = await getUserbyIdfromDb(id)
        if (!user) {
            throw new Apperror("couldn't find user", 404)
        }
        if (user.isBusiness === true) {
            user.isBusiness = false;
        } else {
            user.isBusiness = true;
        }
        const savedUser = await user.save()
        return savedUser
    } catch (error) {
        throw new Apperror(error.message.toString(), 500)
    }
}