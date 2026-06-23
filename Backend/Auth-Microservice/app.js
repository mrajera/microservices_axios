import express from "express";
import cors from "cors";
import dotenv from "dotenv"
import { decryptMiddleware } from "./src/decrypt.middleware.js";
import router from "./src/auth.routes.js";

dotenv.config()

const app = express();

// app.use(cors());
// app.use(express.json(),(req,res,next)=>{
// // console.log(req.body)
// next()
// });

app.use(express.json())
app.use(decryptMiddleware)

app.use('/auth', router)

app.listen(process.env.PORT, () => {
    console.log(`Auth Microservice Listening on ${process.env.PORT}`)
})