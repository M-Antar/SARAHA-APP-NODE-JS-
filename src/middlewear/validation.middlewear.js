export const isvalid = (schema)=>{
    return (req,res,next)=>{
        const {value,error} = schema.validate({...req.body,...req.params,...req.query},{abortEarly:false})
        if(error){
          let errMessages =error.details.map((err)=>{ return err.message})
          errMessages = errMessages.join(" - ")
          throw new Error(errMessages,{cause:409});
        }
    
    next() // go for service
}
}