import { apiresponse } from "../utils/apiresponse.js";
import { asyncHandler } from "../utils/async-handlers.js";

/*
const healthcheck = async (req,res,next) => {
    try{
        const user = await getUserFromdb()

        res.status(200).json(new apiresponse(200,"API is working fine"));
    }
    catch(error){
        next(error);
    }
};   
*/
const healthcheck = asyncHandler(async (req,res) => {
    res.status(200).json(new apiresponse(200,"API is working fine"));
});

export {healthcheck};
