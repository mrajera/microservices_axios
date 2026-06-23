import axios from "axios"
import authClient from "../axiosClient.js"

export const authProxy = async (req, res) =>{
   try {
    console.log("---------Inside authProxy----------")
    const response = await authClient.post(
        `${process.env.AUTH_SERVICE}${req.originalUrl}`,
         req.body
    )
    console.log(response,"response")
    return res.status(response.status).json(response.data)
   } catch (error) {
    console.log(error,"error")
    return res.status(error.response?.status).json(error.response?.data || {message: "Gateway Error"})
   }
}