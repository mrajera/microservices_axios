import crypto from "crypto";
import dotenv from "dotenv"

dotenv.config()

const algorithm = "aes-256-cbc";

const secretKey = crypto
  .createHash("sha256")
  .update(process.env.ENCRYPTION_KEY)
  .digest();

export function decrypt(
  encryptedData,
  ivHex
) {
  const decipher =
    crypto.createDecipheriv(
      algorithm,
      secretKey,
      Buffer.from(ivHex, "hex")
    );

  let decrypted =
    decipher.update(
      encryptedData,
      "hex",
      "utf8"
    );

  decrypted += decipher.final("utf8");

  return decrypted;
}