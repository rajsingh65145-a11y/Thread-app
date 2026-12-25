import { UserService } from "../../services/user.js";
import { requireAuth } from "../../lib/auth.js";
const queries = {
    getUserToken: async (_, payload) => {
        const token = await UserService.getUserToken({
            email: payload.email,
            password: payload.password,
        });
        return token;
    },
    getCurrentLoggedInUser: async (_, __, context) => {
        const user = requireAuth(context);
        return UserService.getUserById(user.id);
    },
};
const mutation = {
    createUser: async (__, payload) => {
        const res = await UserService.createUser({
            firstName: payload.firstname,
            ...(payload.lastname !== undefined ? { lastName: payload.lastname } : {}),
            email: payload.email,
            password: payload.password,
        });
        return res.id;
    },
};
export const resolvers = { queries, mutation };
//# sourceMappingURL=resolvers.js.map