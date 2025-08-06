const UserModel = require('../models/UserModel')
const bcryptjs = require('bcryptjs')

async function registerUser(req, res){
    try {
        const { name, email, password, profile_pic } = req.body;

        const isEmailPresent = await UserModel.findOne({ email })

        if(isEmailPresent){
            return res.status(400).json({
                message: "User Already Exists",
                error: true,
            })
        }

        // hash the password
        const salt = await bcryptjs.genSalt(10);
        const hashpassword = await bcryptjs.hash(password, salt);

        const payload = {
            name,
            email,
            password : hashpassword,
            profile_pic
        }

        const user = new UserModel(payload)
        const SaveUser = await user.save()

        return res.status(201).json({
            success: true,
            message: "User created successfully",
            data: SaveUser
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error : true
        })
    }
}

module.exports = registerUser