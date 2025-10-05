import {Router} from "express";
import {} from "../controllers/auth.controllers.js";
import { validationResult } from "express-validator";
import {userregisterValidator,userLoginValidator} from "../validators/index.js";
import { login, registerUser } from "../controllers/auth.controllers.js";
import { validate } from "../middlewares/validator.middleware.js";

const router = Router();

router.route("/register").post(userregisterValidator(),validate,registerUser);
router.route("/login").post(userLoginValidator(),validate,login);

export default router;


