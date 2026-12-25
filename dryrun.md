# Project Tech Stack & Dry Run Guide (`thread-app-backend`)

Is document mein is project mein use hui har nayi technology aur concept ko detail mein explain kiya gaya hai — **yeh kya hai**, **kyu use hota hai**, aur **is project mein iska use case kya hai**.

---

## 1. GraphQL & Apollo Server (`graphql`, `@apollo/server`, `@as-integrations/express5`)

### Kya hai?
- **GraphQL** ek API query language hai (REST API ka modern alternative) jisme client exact bata sakta hai ki usko server se kaunsa data chahiye — na zyada, na kam.
- **Apollo Server** ek popular GraphQL server library hai jo GraphQL queries/mutations ko parse, validate aur execute karti hai.
- **`@as-integrations/express5`** Apollo Server ko Express 5 app ke `/graphql` route ke saath connect karne ka bridge (middleware) hai.

### Kyu use kiya jata hai?
- **No Over-fetching / Under-fetching:** REST mein ek endpoint fixed JSON deta hai; GraphQL mein client sirf zaroori fields maangta hai (e.g., sirf `firstName` aur `email`).
- **Single Endpoint:** Har resource ke liye alag `/users`, `/posts` routes banane ki jagah ek hi `/graphql` endpoint hota hai.
- **Strongly Typed Schema:** `typeDefs` se pehle hi fix ho jata hai ki data ka shape kya hoga.

### Is Project mein Use Case
- `src/graphql/index.ts` mein `ApolloServer` initialize hota hai aur `User` module ke `typeDefs`, `queries`, `mutation`, aur `resolvers` ko combine karta hai.
- `src/index.ts` mein `/graphql` route par `expressMiddleware` lagaya gaya hai, jo har request ke `Authorization` header se user nikaal kar GraphQL `context` mein bhejta hai.
- **Example Use Cases:**
  - `Mutation`: Naya user register karna (`createUser`).
  - `Query`: Login token lena (`getUserToken`) ya logged-in user ki profile dekhna (`getCurrentLoggedInUser`).

---

## 2. Prisma ORM (`prisma`, `@prisma/client`, `@prisma/adapter-pg`, `pg`)

### Kya hai?
- **Prisma** ek modern TypeScript/Node.js **ORM (Object-Relational Mapper)** hai jo database tables ko TypeScript objects/methods mein convert karta hai.
- **`@prisma/adapter-pg` + `pg`:** Prisma 7 mein PostgreSQL se directly aur fast connect karne ke liye `node-postgres` (`pg`) driver adapter use hota hai.
- **`prisma.config.ts`:** Prisma CLI ke liye configuration file (schema path aur `DATABASE_URL` batati hai).

### Kyu use kiya jata hai?
- **Type Safety:** Raw SQL queries likhne par typo runtime par pakde jaate hain, jabki Prisma compile-time par hi autocomplete aur type checking deta hai.
- **Migrations:** `prisma/migrations/` folder mein database schema ke har change ka versioned SQL history record rehta hai.
- **Clean Code:** `SELECT * FROM users WHERE email = $1` ki jagah seedha `prismaClient.user.findUnique({ where: { email } })` likh sakte hain.

### Is Project mein Use Case
- `prisma/schema.prisma` mein `User` model define hai (jo Postgres ki `users` table se map hota hai).
- `npx prisma generate` se `src/generated/prisma/` mein type-safe client generate hota hai.
- `src/lib/db.ts` mein `PrismaPg` adapter ke saath `prismaClient` export kiya gaya hai.
- `src/services/user.ts` mein `prismaClient.user.create(...)` aur `prismaClient.user.findUnique(...)` se database operations hote hain.

---

## 3. Docker & Docker Compose (`docker-compose.yml`)

### Kya hai?
- **Docker** ek containerization tool hai jo kisi software (jaise PostgreSQL database) ko uske saare dependencies ke saath ek isolated container mein chalata hai.
- **Docker Compose** ek YAML file (`docker-compose.yml`) ke zariye ek command (`docker compose up -d`) se containers start/stop aur configure karne deta hai.

### Kyu use kiya jata hai?
- **No Local Setup Headache:** Har developer ko apne system par manually PostgreSQL install aur configure nahi karna padta.
- **Same Environment Everywhere:** Sabhi machines par exact `postgres:17` version aur same credentials chalte hain.
- **Data Persistence:** Docker `volumes` (`postgres_data`) ki wajah se container restart hone par bhi database ka data delete nahi hota.

### Is Project mein Use Case
- `docker-compose.yml` mein `threads-db` naam ka `postgres:17` container port `5432` par run hota hai, jisme `threads` database pre-configured hai.

---

## 4. Express 5 (`express`)

### Kya hai?
- **Express** Node.js ka sabse popular minimalist web framework hai jo HTTP requests handle karta hai.

### Kyu use kiya jata hai?
- Routing (`app.get('/')`), JSON body parsing (`express.json()`), aur middleware (jaise Apollo GraphQL middleware) ko cleanly manage karne ke liye.

### Is Project mein Use Case
- `src/index.ts` mein HTTP server start karta hai (`PORT` 8000 default), `/` par health-check response (`"Server is up and running"`) deta hai, aur `/graphql` par Apollo Server ko mount karta hai.

---

## 5. TypeScript + ESM + `tsc-watch` (`typescript`, `tsc-watch`, `tsconfig.json`)

### Kya hai?
- **TypeScript** JavaScript ka strongly-typed superset hai jo code run hone se pehle type errors pakad leta hai.
- **ESM (`"type": "module"`, `"module": "nodenext"`):** Modern JavaScript `import/export` syntax (jisme relative imports mein `.js` extension lagta hai).
- **`tsc-watch`:** Ek dev tool jo TypeScript files mein change hote hi automatically compile (`tsc`) karta hai aur server restart karta hai.

### Kyu use kiya jata hai?
- Bade backend projects mein bugs kam hote hain aur IDE mein strong autocomplete milta hai.
- `npm run dev` chalane par har save ke baad manually build aur restart nahi karna padta.

### Is Project mein Use Case
- `src/` ke andar saara TypeScript code likha jata hai.
- Compile hone ke baad JavaScript output `build/` folder mein jata hai (`tsconfig.json` mein `rootDir: "./src"`, `outDir: "./build"`).

---

## 6. JWT Authentication & GraphQL Context (`jsonwebtoken`, `src/lib/auth.ts`)

### Kya hai?
- **JWT (JSON Web Token)** ek signed string token hota hai jo user ke login karne ke baad server generate karta hai. Client har agli request ke `Authorization: Bearer <token>` header mein yeh token bhejta hai.
- **GraphQL Context:** Ek shared object jo har GraphQL request ke saath saare resolvers ko milta hai.

### Kyu use kiya jata hai?
- **Stateless Auth:** Server ko har logged-in user ka session memory mein store nahi karna padta; token verify karke hi user ki identity (`id`, `email`) mil jati hai.
- **Centralized Protection:** `requireAuth(context)` helper har protected resolver mein check karta hai ki user logged in hai ya nahi, warna `UNAUTHENTICATED` error throw karta hai.

### Is Project mein Use Case
- `UserService.getUserToken` login verify karne ke baad 7 days expiry wala JWT sign karta hai.
- `src/index.ts` mein `/graphql` middleware har request ka token `UserService.decodeJWTToken` se verify karke `{ user }` context mein dalta hai.
- `src/lib/auth.ts` ka `requireAuth(context)` protected queries/mutations ko guard karta hai.

---

## 7. Password Hashing with Salt (`node:crypto` — `randomBytes` + `createHmac`)

### Kya hai?
- Node.js ke built-in `crypto` module ka use karke password ko plain text mein store karne ke bajaye **random salt** aur **SHA-256 HMAC** se hash kiya jata hai.

### Kyu use kiya jata hai?
- **Security:** Agar database leak bhi ho jaye, toh kisi ka asli password nahi dikhega.
- **Unique Salt:** Har user ke liye alag random 32-byte salt (`randomBytes(32).toString('hex')`) generate hota hai, taaki same password wale do users ka hash bhi alag ho (rainbow table attacks se bachav).

### Is Project mein Use Case
- `src/services/user.ts` mein `createUser` naya salt bana kar password hash karta hai aur dono (`salt`, `password`) DB mein save karta hai.
- Login ke time `getUserToken` DB se user ka `salt` nikaal kar input password ko dubara hash karta hai aur stored hash se match karta hai.

---

## 8. Environment Variables (`dotenv`)

### Kya hai?
- `.env` file se secret keys aur configuration (`DATABASE_URL`, `JWT_SECRET`, `PORT`) ko `process.env` mein load karne ka package.

### Kyu use kiya jata hai?
- Passwords, DB URLs, aur JWT secrets code mein hardcode nahi karne padte aur `.gitignore` ki wajah se GitHub par leak nahi hote.

### Is Project mein Use Case
- `src/index.ts`, `src/lib/db.ts`, aur `prisma.config.ts` ke top par `import 'dotenv/config'` use hota hai.

---

## End-to-End Dry Run (Ek Request Kaise Flow Hoti Hai?)

1. **Database Start:** `docker compose up -d` se PostgreSQL (`threads-db`) port `5432` par chalta hai.
2. **Server Start:** `npm run dev` TypeScript (`src/`) ko `build/` mein compile karta hai aur `node build/index.js` chalata hai.
3. **Request Aati Hai:** Client `POST /graphql` par query/mutation bhejta hai (optional `Authorization: Bearer <token>` header ke saath).
4. **Express + Context:** `src/index.ts` mein `expressMiddleware` header se JWT nikaalta hai, `UserService.decodeJWTToken` se verify karta hai, aur `{ user }` context banata hai.
5. **Apollo Resolver:** `src/graphql/index.ts` request ko matching resolver (`src/graphql/user/resolvers.ts`) par bhejta hai. Protected operation ho toh `requireAuth(context)` check chalta hai.
6. **Service + Prisma:** Resolver `UserService` (`src/services/user.ts`) ko call karta hai, jo `prismaClient` (`src/lib/db.ts`) ke through PostgreSQL se data read/write karta hai aur response wapas client ko bhejta hai.
