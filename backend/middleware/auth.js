const auth = (req, res, next) =>{
    if(req.headers.authorization === process.env.SECRET_KEY){
        next();
    }
    else{
        res.status(401).json({error: "Not Allowed"})
    }
}

export default auth;