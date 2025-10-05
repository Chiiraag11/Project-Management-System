class apierror extends Error {
    constructor(
        statuscode,
        message = "Something Went Wrong",
        errors = [],
        stack = "<stack trace>"
    ){
        super(message)
        this.statuscode = statuscode;
        this.message = message;
        this.errors = errors;
        this.stack = stack;
        this.success = false;
        this.data = null;

        if(stack){
            this.stack = stack;
        } else{
            Error.captureStackTrace(this, this.constructor);
        }
    }
}

export {apierror};

//in case of error response