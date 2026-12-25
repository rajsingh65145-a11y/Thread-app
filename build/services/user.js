import { createHmac, randomBytes } from 'node:crypto';
import jwt from 'jsonwebtoken';
import { prismaClient } from "../lib/db.js";
function getJwtSecret() {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error('JWT_SECRET environment variable is not defined');
    }
    return secret;
}
export class UserService {
    static generateHash(salt, password) {
        const hashedPassword = createHmac('sha256', salt).update(password).digest('hex');
        return hashedPassword;
    }
    static createUser(payload) {
        const { firstName, lastName, email, password } = payload;
        const salt = randomBytes(32).toString('hex');
        const hashedPassword = UserService.generateHash(salt, password);
        return prismaClient.user.create({
            data: {
                firstname: firstName,
                lastname: lastName ?? null,
                email,
                salt,
                password: hashedPassword,
            },
        });
    }
    static getUserByEmail(email) {
        return prismaClient.user.findUnique({ where: { email } });
    }
    static async getUserToken(payload) {
        const { email, password } = payload;
        const user = await UserService.getUserByEmail(email);
        if (!user)
            throw new Error('user not found');
        const userSalt = user.salt;
        const userHashPassword = UserService.generateHash(userSalt, password);
        if (userHashPassword !== user.password) {
            throw new Error('incorrect Password');
        }
        const token = jwt.sign({ id: user.id, email: user.email }, getJwtSecret(), { expiresIn: '7d' });
        return token;
    }
    static decodeJWTToken(token) {
        try {
            const decoded = jwt.verify(token, getJwtSecret());
            if (typeof decoded === 'object' && decoded !== null && 'id' in decoded && 'email' in decoded) {
                return {
                    id: String(decoded.id),
                    email: String(decoded.email),
                };
            }
            return null;
        }
        catch {
            return null;
        }
    }
    static async getUserById(id) {
        const user = await prismaClient.user.findUnique({ where: { id } });
        if (!user)
            return null;
        return {
            id: user.id,
            firstName: user.firstname,
            lastName: user.lastname,
            email: user.email,
            profileImageURL: user.profileImage_URL,
        };
    }
}
export default UserService;
//# sourceMappingURL=user.js.map