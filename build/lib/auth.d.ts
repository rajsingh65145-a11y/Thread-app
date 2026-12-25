import type { JwtUserPayload } from '../services/user.js';
export interface GraphQLContext {
    user: JwtUserPayload | null;
}
/**
 * Ensures the current GraphQL request has an authenticated user in context.
 * Throws an UNAUTHENTICATED GraphQLError when missing.
 */
export declare function requireAuth(context: GraphQLContext): JwtUserPayload;
//# sourceMappingURL=auth.d.ts.map