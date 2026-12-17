import type { Request, Response } from 'express'
import { loginValidation, userValidation } from '../validators/user.validator.ts'
import userModel from '../model/user.model.ts'
import { hashPassword, verifyHashPassword } from '../services/hashPassword.services.ts'
import { createToken } from '../services/tokenServices.ts'

export async function registerUser(request: Request, response: Response): Promise<Response> {
    try {

        const { data, success, error } = userValidation.safeParse(request.body)
        if (error || !success) {
            return response.status(404).json({
                message: 'data did not give properly'
            })
        }

        const { fullName, email, password } = data

        const isExstingUserPresent = await userModel.findOne({ email: email })
        if (isExstingUserPresent !== null) {
            return response.status(409).json({
                message: 'you are already present 😍'
            })
        }
        const hashedPassword = hashPassword(password);
        const user = await userModel.create({
            ...data,
            password: hashedPassword,
            fullName: {
                firstName: fullName.firstName,
                ...(fullName.lastName != undefined && { lastName: fullName.lastName })
            }
        })
        if (!user) {
            return response.status(401).json({
                message: 'user is not created !'
            })
        }

        user.isActive = user.isVarified = true //chained assignment
        await user.save();

        const token = createToken(user)
        response.cookie("user_Authentication_token", token);

        return response.status(200).json({
            message: 'wellcome to HireHub🙋‍♂️',
            user: user
        })
    } catch (error) {
        return response.status(500).json({ message: 'internal sever error' })
    }
}

export async function userLogin(request: Request, response: Response): Promise<Response> {
    try {
        const { data, error, success } = loginValidation.safeParse(request.body)
        if (error || !success) {
            return response.status(401).json({
                message: 'please enter the email and password properly'
            })
        }

        const { email, password } = data;

        const user = await userModel.findOne({ email }).select('+password')
        if (!user) {
            return response.status(401).json({
                message: 'this user is not present in our application!'
            })
        }

        if (user.isActive === true) {
            return response.status(401).json({
                message: 'user is already loggedin'
            })
        }

        const compareHashPassword = await verifyHashPassword(user?.password, password);
        if (compareHashPassword == false) {
            return response.status(401).json({
                message: 'wrong password'
            })
        }

        const token = createToken(user)
        response.cookie("user_Authentication_token", token);

        user.isActive = user.isVarified = true //chained assignment
        await user.save();

        const { password: _password, ...safeUser } = user.toObject()// deleting the password before sending the data 
        /*
          in the upper part thare is an intaresting part :
          to delete the password before sending the user in the fontend i first destracture the user 
          stape 1: conver the user into js object because A Mongoose document is a special class instance with extra methods and internal state.
          stape 2: password: _password takes the password property out of the object and puts it in a new variable named _password (the password: part is a rename).
                   ...safeUser collects all the remaining properties into a new object called safeUser.
         */

        return response.status(200).json({
            message: 'user loggedin successfully',
            user: safeUser
        })
    } catch (error) {
        return response.status(500).json({
            message: "internal server error in login user"
        })
    }
}

export async function logoutUser(request: Request, response: Response) {

    try {
        /*error handling*/
        const deleteToken = response.clearCookie('user_Authentication_token');
        if (!deleteToken) {
            return response.status(400).json({
                message: 'token is not deleted'
            })
        }

        const user = await userModel.findById(request.user?.id);
        if (user === null) {
            return response.status(401).json({
                message: "user is not founded"
            })
        }

        /*execution*/
        user.isActive = false;
        await user.save();

        return response.status(200).json({
            message: 'user is logout successfully'
        })

    } catch (error) {
        return response.status(500).json({
            message: 'internal server error',
            error: error
        })
    }
}

export async function getUser(request: Request, response: Response) {
    try {
        const user = await userModel.findById(request.user?.id, {
            password: 0
        });

        if (user == null || !user) {
            return response.status(404).json({
                message: 'user is did not found !'
            })
        }

        return response.status(200).json({
            message: "fatch user successfully",
            user: user
        })

    } catch (error) {
        return response.status(500).json({
            message: 'internal server error',
            error: error
        })
    }
}