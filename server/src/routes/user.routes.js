import { Router } from "express";
import { getUser,loginUser,logoutUser } from "../controllers/user.controller.js";
import { upload } from "../middlewares/multer.middleware.js";
import { JwtVerify } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/register").post(upload.none(), getUser);
router.route("/loginUser").post(upload.none(), loginUser);
router.route("/logoutUser").post(JwtVerify, logoutUser);

export default router;
