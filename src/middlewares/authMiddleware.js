import { config } from "../../config.js";
import jsonwebtoken from "jsonwebtoken";

export const validateAuthCookie = (allowedTypes = []) => {
    return (req, res, next) => {
        try {
            const { authCookie } = req.cookies;

            if(!authCookie){
                return res.status(403).json({message: "No cookie found, Authorization failed"});
            }

            const decoded = jsonwebtoken.verify(authCookie, config.JWT.secret);

            if(!allowedTypes.includes(decoded.userType)){
                return res.status(401).json({message: "Access denied"});
            }

            next();
        } catch (error) {
            console.log("error " + error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }
}