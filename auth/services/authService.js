import { verifyToken } from '../providers/userToken.js'
export const auth = (req, res, next) => {
    if (req.method == "OPTIONS") {
        return next()
    }

    const token = req.header('x-auth-token')
    if (!token) {
        return res.status(401).send({ error: 'invalid token' })
    }
    try {
        const userDetails = verifyToken(token);
        req.user = userDetails;
        next();
    } catch (error) {
        return res.status(401).send({ error: 'invalid token' })
    }
}

export const isAdmin = (req, res, next) => {
    try {
        if (!req.user) {
            return res.status(401).send("You don't have credentials")
        } if (req.user.isAdmin == false) {
            return res.status(403).send("You don't have Admin credentials")
        } next()
    } catch (error) {
        res.status(403).send(error.message)
    }
}