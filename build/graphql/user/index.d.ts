export declare const User: {
    typeDefs: string;
    queries: string;
    mutation: string;
    resolvers: {
        queries: {
            getUserToken: (_: unknown, payload: {
                email: string;
                password: string;
            }) => Promise<string>;
            getCurrentLoggedInUser: (_: unknown, __: unknown, context: import("../../lib/auth.js").GraphQLContext) => Promise<import("../../services/user.js").GraphQLUser | null>;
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
};
//# sourceMappingURL=index.d.ts.map