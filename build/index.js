import 'dotenv/config';
import express from 'express';
import { expressMiddleware } from '@as-integrations/express5';
import createApolloGraphQlServer from './graphql/index.js';
import UserService from './services/user.js';
async function init() {
    const app = express();
    const PORT = Number(process.env.PORT) || 8000;
    // create graphql server//
    app.use(express.json());
    // start  graphql server
    app.get('/', (req, res) => {
        res.json({ message: 'Server is up and running' });
    });
    const graphql = await createApolloGraphQlServer();
    app.use('/graphql', expressMiddleware(graphql, {
        context: async ({ req }) => {
            const authHeader = req.headers['authorization'];
            if (!authHeader)
                return { user: null };
            const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : authHeader;
            const user = UserService.decodeJWTToken(token);
            return { user };
        }
    }));
    app.listen(PORT, () => console.log(`server started at PORT:${PORT}`));
}
init();
//# sourceMappingURL=index.js.map