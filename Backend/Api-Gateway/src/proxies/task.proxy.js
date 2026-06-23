import axios from "axios"
import axiosClient from "../axiosClient.js"

export const taskProxy = async (req, res) =>{
   try {
    console.log("---------Inside taskProxy---------")
    const response = await axiosClient.post(
        `${process.env.TASK_SERVICE}${req.originalUrl}`,
         req.body
    )
    console.log(response,"response")
    return res.status(response.status).json(response.data)
   } catch (error) {
    console.log(error,"error")
    return res.status(error.response?.status).json(error.response?.data || {message: "Gateway Error"})
   }
}