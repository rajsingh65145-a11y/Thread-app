import { UserService } from "../../services/user.js";
import { requireAuth, type GraphQLContext } from "../../lib/auth.js";

const queries = {
  getUserToken: async (
    _: unknown,
    payload: { email: string; password: string }
  ) => {
    const token = await UserService.getUserToken({
      email: payload.email,
      password: payload.password,
    });
    return token;
  },
  getCurrentLoggedInUser: async (
    _: unknown,
    __: unknown,
    context: GraphQLContext
  ) => {
    const user = requireAuth(context);
    return UserService.getUserById(user.id);
  },
};

const mutation = {
  createUser: async (
    __: unknown,
    payload: {
      firstname: string;
      lastname?: string;
      email: string;
      password: string;
    }
  ) => {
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
