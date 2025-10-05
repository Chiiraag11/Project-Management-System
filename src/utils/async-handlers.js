const asyncHandler = fn => (requsetHandler) => {
    return(req,next,res) => {
        Promise
        .resolve(requsetHandler(req,res,next))
        .catch((error) => next(error))
    };
};

export { asyncHandler };