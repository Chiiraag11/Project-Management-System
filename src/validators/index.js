import {body} from 'express-validator';

const userregisterValidator = () => {
    return[
        body("email")
            .trim()
            .notEmpty()
            .withMessage("Email is required")
            .isEmail()
            .withMessage("Invalid email address"),

        body("username")
            .trim()
            .notEmpty()
            .withMessage("Username is required")
            .isLength({min:3, max:20})
            .withMessage("Username must be between 3 and 20 characters long"),

        body("password")
            .trim()
            .notEmpty()
            .withMessage("Password is required")
            .isLength({min:6})
            .withMessage("Password must be at least 6 characters long"),

        body("fullname")
            .trim()
            .notEmpty()
            .withMessage("Fullname is required")
            .isLength({max:50})
            .withMessage("Fullname must be at most 50 characters long")
    ]
}
   
export { userregisterValidator, userLoginValidator };

const userLoginValidator = () => {
    return[
        body("email")
            .trim()
            .notEmpty()
            .withMessage("Email is required")
            .isEmail()
            .withMessage("Invalid email address"),

        body("password")
            .trim()
            .notEmpty() 
            .withMessage("Password is required")

    ]
}