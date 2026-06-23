import { loginService, logoutService, signupService } from "./auth.service.js";

export async function signup(req, res) {
  try {
    const result = await signupService(req.body);

    return res.status(201).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.log('Error inside signup service', error)
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}

export async function login(req, res) {
  try {
    console.log("Inside login")
    const result = await loginService(req.body);
    
    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: error.message,
    });
  }
}

export async function logout(req, res) {
  try {
    const result = await logoutService();

    return res.status(200).json({
      success: true,
      message: result,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}