import { GraphQLError } from 'graphql';
import type { JwtUserPayload } from '../services/user.js';

export interface GraphQLContext {
    user: JwtUserPayload | null;
}

/**
 * Ensures the current GraphQL request has an authenticated user in context.
 * Throws an UNAUTHENTICATED GraphQLError when missing.
 */
export function requireAuth(context: GraphQLContext): JwtUserPayload {
    if (!context?.user?.id) {
        throw new GraphQLError('Unauthorized: Please log in first', {
            extensions: {
                code: 'UNAUTHENTICATED',
            },
        });
    }
    return context.user;
}
