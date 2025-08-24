// import jwt from 'jsonwebtoken';

// const userAuth = async(req, res, next)=>{

// const{token} = req.cookies;

// if(!token){
//     return res.json({
//         success: false,
//         message:"Not Authorized login again"
//     })
// }

// try {

//    const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);

//    if(tokenDecode.id){
//     req.body.userId = tokenDecode.id
//    }
//    else{
//       return res.json({
//         success: false,
//         message:"Not Authorized login again"
//     })
//    }

//    next();
    
// } catch (error) {
//      return res.json({
//         success: false,
//         message:error.message
//     })
// }

// }

// export default userAuth;


import jwt from 'jsonwebtoken';

const userAuth = async(req, res, next) => {
    const {token} = req.cookies;

    if(!token) {
        return res.status(401).json({
            success: false,
            message: "Not authorized - please login again"
        });
    }

    try {
        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);
        
        if(!tokenDecode.id) {
            return res.status(401).json({
                success: false,
                message: "Invalid token - please login again"
            });
        }

        // Add userId to req.user instead of req.body
        req.user = { id: tokenDecode.id };
        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: error.message
        });
    }
}

export default userAuth;