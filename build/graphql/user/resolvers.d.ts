import { type GraphQLContext } from "../../lib/auth.js";
export declare const resolvers: {
    queries: {
        getUserToken: (_: unknown, payload: {
            email: string;
            password: string;
        }) => Promise<string>;
        getCurrentLoggedInUser: (_: unknown, __: unknown, context: GraphQLContext) => Promise<import("../../services/user.js").GraphQLUser | null>;
    };
    mutation: {
        createUser: (__: unknown, payload: {
            firstname: string;
            lastname?: string;
            email: string;
            password: string;
        }) => Promise<string>;
    };
};
//# sourceMappingURL=resolvers.d.ts.map