import { ApolloServer } from '@apollo/server';
import { User } from './user/index.js';
async function createApolloGraphQlServer() {
    const graphql = new ApolloServer({
        typeDefs: `
        ${User.typeDefs}
        type Query {
            ${User.queries}
        }
            type Mutation{
            ${User.mutation}
            }
    `,
        resolvers: {
            Query: {
                ...User.resolvers.queries,
            },
            Mutation: {
                ...User.resolvers.mutation,
            },
        }
    });
    await graphql.start();
    return graphql;
}
export default createApolloGraphQlServer;
//# sourceMappingURL=index.js.map