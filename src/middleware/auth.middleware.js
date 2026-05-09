import jwt from "jsonwebtoken"
import { InvalidTokenException, NotConfirmedEmail, NotFoundException, UserLoginAgain } from "../utils/exceptions.js"
import { UserModel } from "../db/model/userModel.js"

export const tokenTypes = {
    access : "access",
    refresh : "refresh"
}
Object.freeze(tokenTypes)
export const decodeToken = async ({authoization, type= tokenTypes.access, next})=>{
     if (!authoization) {
            return next(new InvalidTokenException())
        }

        let signature = process.env.ACCESS_SEGNATURE
        if (type == tokenTypes.refresh) {
            signature = process.env.REFRESH_SEGNATURE
        }

        if (!authoization.startsWith(process.env.BEREAR_KEY)) {
            return next(new NotFoundException())
        }
        const token = authoization.split(' ')[1]
        
        const data = jwt.verify(token, signature)
        const user = await UserModel.findById( data._id )
        if (!user) {
            return next (new NotFoundException('user'))
        }
        if (!user.confirmed) {
            throw new NotConfirmedEmail()
        }
        if ( user.changedCredentialsAt?.getTime() > data.iat *1000) {
            throw new UserLoginAgain()
        }
        return user
}


export const auth = () => {
    return async (req, res, next) => {
        try {
            const authHeader = req.headers.authorization;
            if (!authHeader) {
                throw new InvalidTokenException();
            }

            const user = await decodeToken({
                authoization: authHeader
            });
            req.user = user;

            next();

        } catch (error) {
            next(error);
        }
    };
};