import crypto from "crypto";
import dotenv from "dotenv"
dotenv.config()
const algorithm = "aes-256-cbc";

const secretKey = crypto
  .createHash("sha256")
  .update(process.env.ENCRYPTION_KEY)
  .digest();

  
export function encrypt(data) {

  console.log('Inside Encryption', 'data', data)
    
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(
    algorithm,
    secretKey,
    iv
  );

  let encrypted = cipher.update(
    data,
    "utf8",
    "hex"
  );

  encrypted += cipher.final("hex");

  console.log('iv.toString("hex")', iv.toString("hex"))
  console.log('encrypted', encrypted)
  return { 
    iv: iv.toString("hex"),
    payload: encrypted
   };
}