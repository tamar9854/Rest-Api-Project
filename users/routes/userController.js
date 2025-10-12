import express from "express";
import *as service from "../services/userService.js";
import *as tokenService from "../../auth/services/authService.js"



const router = express.Router()


router.get("/", tokenService.auth, tokenService.isAdmin, async (req, res) => {
    try {
        const allUsers = await service.getAllUsers()
        res.send(allUsers)

    } catch (error) {
        console.log(error)
        res.status(error.httpCode || 500).send(error.message)
    }
})


router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await service.login(email, password)
        res.send(user)

    } catch (error) {
        console.log(error)
        res.status(error.httpCode || 401).send("incorrect email or password")
    }

})

router.post("/", async (req, res) => {
    try {
        const user = req.body;
        const newUser = await service.createUser(user)
        res.send(newUser)
    } catch (error) {
        console.log(error)
        res.status(error.httpCode || 400).send(error.message)
    }

})

router.get("/:id", tokenService.auth, async (req, res) => {
    try {
        const { id } = req.params;
        if (req.user._id == id || req.user.isAdmin == true) {
            const user = await service.getUserById(id)
            res.send(user)
        } else { res.status(403).send("you don't have authorization") }
    } catch (error) {
        console.log(error)
        res.status(error.httpCode || 404).send(error.message)
    }


})

router.put("/:id", tokenService.auth, async (req, res) => {
    try {
        const { id } = req.params;
        const { user } = req.body;
        if (req.user._id == id) {
            const updatedUser = await service.updateUser(id, user)
            res.send(updatedUser)
        } else {
            res.send("you don't  have authorization").status(403)
        }

    } catch (error) {
        console.log(error.message)
        res.send(error.message).status(error.httpCode || 500)
    }

})

router.patch("/:id", tokenService.auth, async (req, res) => {
    try {
        const { id } = req.params;
        if (req.user._id == id) {
            const updatedUser = await service.userBizstatus(id)
            res.send(updatedUser)
        } else { res.send("you don't  have authorization").status(403) }
    } catch (error) {
        console.log(error.message)
        res.send(error.message).status(error.httpCode || 500)
    }
})

router.delete("/:id", tokenService.auth, async (req, res) => {
    try {
        const { id } = req.params;
        if (req.user._id == id || req.user.isAdmin) {
            const deletedUser = await service.deleteUser(id)
            res.send(deletedUser)

        } else {
            res.send("you don't have authorization").status(403)
        }
    } catch (error) {
        console.log(error.message)
        res.send(error.message).status(error.httpCode || 500)
    }
})


export default router