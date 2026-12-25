import { GraphQLError } from 'graphql';
/**
 * Ensures the current GraphQL request has an authenticated user in context.
 * Throws an UNAUTHENTICATED GraphQLError when missing.
 */
export function requireAuth(context) {
    if (!context?.user?.id) {
        throw new GraphQLError('Unauthorized: Please log in first', {
            extensions: {
                code: 'UNAUTHENTICATED',
            },
        });
    }
    return context.user;
}
//# sourceMappingURL=auth.js.map