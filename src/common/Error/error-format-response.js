
export class AppHttpError extends Error{
    constructor(message="Internal Server Error",statusCode=500,code="INTERNAL_SERVER_ERR",details=null){
       super(message);
       this.statusCode=statusCode;
       this.code=code;
       this.details=details
    }
}