import User from "../models/User.js"
import _ from "lodash";
import { createUserinDb, getAllUsersfromDb, getUserbyEmailinDb, getUserbyIdfromDb, updateUserfromDb, deleteUserfromDb, changeBizstatus } from "./userDataService.js"
import { verifyPass, generatePassword } from "../helpers/userPassword.js"
import { createToken } from "../../auth/providers/userToken.js";
import Apperror from "../../helpers/appError.js";

export const createUser = async (user) => {
    try {
        const createPass = generatePassword(user.password)
        user.password = createPass
        const savedUser = await createUserinDb(user)
        const DTOuser = _.pick(savedUser, ["email", "name", "_id"])
        return DTOuser

    } catch (error) {
        throw new Apperror(error.message, error.httpCode || 500);
    }

}

export const getAllUsers = async () => {
    try {
        const allUsers = await getAllUsersfromDb()
        const DTOallusers = allUsers.map((user) => _.pick(user, ["email", "name", "_id"]))
        return DTOallusers

    } catch (error) {
        throw new Apperror(error.message, error.httpCode || 500);
    }

}


export const login = async (email, password) => {
    try {
        const useremail = await getUserbyEmailinDb(email)
        if (!useremail) {
            throw new Apperror("email not find", 404)
        }
        const comparepass = verifyPass(password, useremail.password)
        if (!comparepass) {
            throw new Apperror("password does not match", 400)
        }
        const token = createToken(useremail);
        return token;
    } catch (error) {
        throw new Apperror(error.message, error.httpCode || 500);
    }
}

export const getUserById = async (id) => {
    try {
        const userById = await getUserbyIdfromDb(id);
        return userById
    } catch (error) {
        throw new Apperror(error.message, error.httpCode || 500);

    }

}

export const updateUser = async (id, user) => {
    try {
        const updatedUser = await updateUserfromDb(id, user);

        if (!updatedUser) {
            throw new Apperror("User not found", 404)
        }
        return updatedUser
    } catch (error) {
        throw new Apperror(error.message, error.httpCode || 500);
    }
}

export const deleteUser = async (id) => {
    try {
        const user = await deleteUserfromDb(id)
        if (!user) {
            throw new Apperror("couldn't find and delete user with this id", 404)
        }
        return user
    } catch (error) {
        throw new Apperror(error.message, error.httpCode || 500);
    }

}

export const userBizstatus = async (id) => {
    try {
        const user = await changeBizstatus(id)
        if (!user) {
            throw new Apperror("couldnt find user", 404)
        } else {
            return user
        }
    } catch (error) {
        throw new Apperror(error.message, error.httpCode || 500);
    }
}