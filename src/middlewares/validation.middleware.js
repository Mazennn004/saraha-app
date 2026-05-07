import { BadRequestException } from "../common/Error/error-exceptions.js";


export const validateRequest = (schema) => {
  return (req, res, next) => {
    
    let errors=[];
    for (const key in schema) {
      const { value, error } = schema[key].validate(req[key]);
    if(error){
        errors.push(error)
    }
    }
    
   if(errors.length){
    throw new BadRequestException("input Validation Error","VALIDATION_ERR",400,errors)
   }
   next();
  };
};
