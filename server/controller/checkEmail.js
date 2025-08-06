const UserModel = require("../models/UserModel");

async function checkEmail(req, res){
    try {
        const { email } = req.body;

        const emailExist = await UserModel.findOne({email}).select("-password");

        if(!emailExist){
            return res.status(400).json({
                message: "User doesn't exist",
                error: true
            })
        }

        return res.status(201).json({
            success: true,
            message:"User verified",
            data: emailExist
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true
        })
    }
}

module.exports = checkEmail