import { Router } from "express";
import {
  getUser,
  loginUser,
  logoutUser,
  refreshAccessToken,
} from "../controllers/user.controller.js";
import { upload } from "../middlewares/multer.middleware.js";
import { JwtVerify } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/register").post(upload.none(), getUser);
router.route("/loginUser").post(upload.none(), loginUser);

// secured routes
router.route("/logoutUser").post(JwtVerify, logoutUser);
router.route("/refresh_Token").post(refreshAccessToken);

export default router;
