import { decrypt } from "./decryption.js";

export const decryptMiddleware =
  (req, res, next) => {
    try {
      // const req1=JSON.parse(JSON.stringify(req))
    //   console.log('Inside 1111' )
    //   console.log("Inside decrypt Middleware", req)
      const { iv, payload } = req.body;

      if (!iv || !payload) {
        return next();
      }

      const decryptedBody =
        decrypt(payload, iv);

    //   console.log(decryptedBody)
    //   console.log(typeof decryptedBody)

      req.body = JSON.parse(
        decryptedBody
      );

    //   console.log('Inside req.body', req.body)

      next();
    } catch (error) {
      return res.status(400).json({
        message:
          "Failed to decrypt request",
      });
    }
  };