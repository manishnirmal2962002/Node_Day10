const express = require("express")
const { registerController, loginController } = require("../controlers/authControlers")

const router = express.Router()

//routes
//1.register | post

router.post('/register',registerController)

//2.login
router.post('/login',loginController)



module.exports = router