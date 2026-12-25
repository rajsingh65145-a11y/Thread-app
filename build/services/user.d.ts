export interface JwtUserPayload {
    id: string;
    email: string;
}
export interface GraphQLUser {
    id: string;
    firstName: string;
    lastName: string | null;
    email: string;
    profileImageURL: string | null;
}
export interface CreateUserPayload {
    firstName: string;
    lastName?: string;
    email: string;
    password: string;
}
export interface GetUserTokenPayload {
    email: string;
    password: string;
}
export declare class UserService {
    private static generateHash;
    static createUser(payload: CreateUserPayload): import("../generated/prisma/models.js").Prisma__UserClient<{
        id: string;
        firstname: string;
        lastname: string | null;
        profileImage_URL: string | null;
        email: string;
        password: string;
        salt: string;
        createdAt: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: import("../generated/prisma/internal/prismaNamespace.js").GlobalOmitConfig | undefined;
    }>;
    private static getUserByEmail;
    static getUserToken(payload: GetUserTokenPayload): Promise<string>;
    static decodeJWTToken(token: string): JwtUserPayload | null;
    static getUserById(id: string): Promise<GraphQLUser | null>;
}
export default UserService;
//# sourceMappingURL=user.d.ts.map