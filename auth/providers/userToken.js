import jwt from "jsonwebtoken"

const serverSecret = "jfdjk4939i"

export const createToken = (user) => {
    try {
        const userDetails = { _id: user._id, isBusiness: user.isBusiness, isAdmin: user.isAdmin }
        const token = jwt.sign(userDetails, serverSecret, { expiresIn: "1d" })
        return token
    } catch (error) {
        throw new Error("unahutorized user " + error.message)

    }
}



export const verifyToken = (token) => {
    const userDetails = jwt.verify(token, serverSecret)
    return userDetails
}