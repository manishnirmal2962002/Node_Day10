
const registerController = async (request,res) => {
    try{
        console.log(req.body)


    const {userName, email, password,  address, phone, address, answer } = request.body
    //validation
        if (!userName || !email || !password || !phone || !address  || !answer) {
            return res.status(500).send({
                success: false,
                message: "all fields re required"
            })
        }
    }
    catch (error){
       res.status(500).send({
        success: false,
        message: "error in register APi",
        error
       })
    }
}
module.export = {registerController}