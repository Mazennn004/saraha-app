export const responseFormatter=(handler)=>{
    return async (req,res,next)=>{
        const result=await handler(req,res,next);
        if(res.headerSent) return;
        return res.status(result.status || 200).json({
            status:"success",
            message:result.message || "",
            data:result.data,

        })
    }
}