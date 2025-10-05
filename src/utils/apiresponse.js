class apiresponse{
    constructor(statuscode,message,data = "Success"){
        this.statuscode = statuscode;
        this.message = message;
        this.data = data;
        this.success = statuscode<400;

    }
}

export{apiresponse};

//this is the repsonse