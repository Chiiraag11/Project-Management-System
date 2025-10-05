import { validationResult } from "express-validator";
import { apierror } from "../utils/apierror.js";


export const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (errors.isEmpty()) {
        return next(new apierror("Validation failed", 400, errors.array()));
    }
   const extractederrors = [];
   errors.array().map(err => extractederrors.push({ [err.path]: err.msg }));

   throw new apierror("Received data is not valid", 400, extractederrors);
};