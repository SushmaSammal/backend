import jwt from "jsonwebtoken";

const authmidilware = (req, res, next) => {
    try {
        const authToken = req.headers.authorization;
        // console.log(authToken);
        if (!authToken || !authToken.startsWith('Bearer')) {
            return res.status(401).json({
                message: "NO token found."
            })
        }
        

        //extract token//
        const token = authToken.slice(7);
        
        
        //verify tooken //
        const decode = jwt.verify(token, "DWA1234567");
        

        //store user data in request//
        req.user = decode;

        //move to next //
        next();
    }
    catch (error) {
        return res.status(401).json({
            message: " invalid or expried token "
        })
    }
};

export default authmidilware;