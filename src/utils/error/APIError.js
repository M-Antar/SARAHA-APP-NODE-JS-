class APIError extends Error{
    constructor(msg , statusCode , errorType){
        super(msg)
        this.statusCode = statusCode
        this.errorType = errorType
    }
}

export default APIError