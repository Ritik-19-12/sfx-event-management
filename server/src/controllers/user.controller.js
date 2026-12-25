import {asyncHandler} from "../utils/asyncHandler.js";

const getUser = asyncHandler(async(req,res)=>{
    res.status(200).json({
        Message:"ok"
    })
})

export {
    getUser
}