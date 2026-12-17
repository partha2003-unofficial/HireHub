import type { Request, Response, NextFunction } from "express";
import { verifyToken } from "../services/tokenServices.ts";
import userModel from "../model/user.model.ts";

export async function authenticaitonUser(request: Request, response: Response, next: NextFunction) {
    try {
        const token = request.headers?.cookie?.split('=')[1] || null
        if (!token) {
            return response.status(404).json({
                message: "user did not loggedin !",
                token: token
            })
        }
        const vaidateToken = verifyToken(token);

        const findUser = await userModel.findById(vaidateToken.id);

        if (findUser === null ||
            !["EMPLOYER", "CANDIDATE"].includes(findUser?.role)) {

            return response.status(400).json({
                message: 'user is not validate'
            })
        }

        if (findUser.isActive === false) {
            return response.status(409).json({
                message: 'user is already loggedout'
            })
        }

        request.user = vaidateToken;
        next();

    } catch (error) {
        return response.status(500).json({
            message: 'internal server error in middleware'
        })
    }

}  