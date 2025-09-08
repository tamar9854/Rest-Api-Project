import User from "../models/User";


export const getAllUsers = async () => {
    try {
        const users = await User.find()
        return users
    } catch (error) {
        console.log(error)
        if (error.name == "MongoNetworkError" || error.message.includes("ECONNREFUSED")) {
            throw new Error("Couldn't connect to Database")
        }
        throw new Error("Unknown Error")
    }

}

export const getUserbyId = async (id) => {
    try {
        const user = await User.findById(id)
        return user
    } catch (error) {
        console.log(error)
        if (error.name == "MongoNetworkError" || error.message.includes("ECONNREFUSED")) {
            throw new Error("Couldn't connect to Database")
        }
        throw new Error("We couldn't find that Id")
    }

}

export const getUserbyEmail = async (email) => {
    try {
        const user = await User.findOne({ email })
        return user

    } catch (error) {
        console.log(error)
        if (error.name == "MongoNetworkError" || error.message.includes("ECONNREFUSED")) {
            throw new Error("Couldn't connect to Database")
        }

        throw new Error("We couldn't find any user that match this email")

    }
}

export const createUser = async (user) => {
    try {
        const newUser = new User(user)
        const userforDb = await newUser.save()
        return userforDb

    } catch (error) {
        if (error.code === 11000 && error.keyPattern.email) {
            throw new Error("Email Already exists")

        } if (error.name == "ValidationError") {
            const errors = Object.values(error.errors).map((e) => e.message).join(",")
            throw new Error("the Following validation Errors" + errors)
        }
        if (error.name == "MongoNetworkError" || error.message.includes("ECONNREFUSED")) {
            throw new Error("Couldn't connect to Database")
        }
        throw new Error("Unable to create user")
    }

}

export const updateUser = async (id, user) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(id, user, { new: true })
        return updatedUser

    } catch (error) {
        console.log(error)
        if (error.name == "MongoNetworkError" || error.message.includes("ECONNREFUSED")) {
            throw new Error("Couldn't connect to Database")
        } if (error.name == "ValidationError") {
            const errors = Object.values(error.errors).map((e) => e.message).join(",")
            throw new Error("the Following validation Errors" + errors)

        } throw new Error("Unable to update user")
    }
}

export const deleteUser = async (id) => {
    try {
        await User.findByIdAndDelete(id)
        return id
    } catch (error) {
        console.log(error)
        if (error.name == "MongoNetworkError" || error.message.includes("ECONNREFUSED")) {
            throw new Error("Couldn't connect to Database")
        } throw new Error("Unable to delete user")

    }
}