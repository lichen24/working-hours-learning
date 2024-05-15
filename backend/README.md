## Project Gate 2.0 Backend

This is the backend for the Project Gate 2.0 project.

### API Docs

The API docs can be found [here](https://git.dc.turkuamk.fi/project-gate-2.0/project-gate-2.0/-/tree/main/backend/docs/Endpoints.md?ref_type=heads).

### Technologies used

- Node.js v20.9.0
- Typescript
- ESlint
- MariaDB / MySQL
- ExpressJS
- Jest
- Prisma
- Bcrypt

### Quickstart

⚠️ **Note**: This project requires Node.js 20.9.0 to run

```bash
$ git clone https://git.dc.turkuamk.fi/project-gate-2.0/project-gate-2.0.git # Clone this repository
$ cd backend # Go into the backend directory
```

If you're using Windows, run the `setup.sh {YOUR DATABASE URL HERE}` file using git bash inside the backend directory. If you're using linux you can just run the file as is.

### Npm scripts

```bash
$ npm run dev # Run the development version using Nodemon
$ npm start # Run the production build
$ npm run build # Build TypeScript into JavaScript
$ npm run test # Run unit tests
$ npm run prettier # Run prettier formatting
```

### Technical Details

This project uses **RS256 Json Web Tokens** for user authtentication. For database operations [Prisma](https://www.prisma.io/) along with **MariaDb/MySQL** is used. Unit tests are run with [Jest](https://jestjs.io/). RESTful API is made with [Fastify](https://fastify.dev/). The API uses [Zod](https://zod.dev/) for validation and typings for a nicer developer experience. Database ids are generated using the [Twitter Snowflake](https://blog.twitter.com/engineering/en_us/a/2010/announcing-snowflake) algorithm to make everything easier to sort chronologically.

⚠️**Note**: Snowflake ids should be represented inside JavaScript as `bigint`s or `string`s, but never `number`s since numbers. Also the ids must be sent as strings through the API.

#### Why Prisma?

Prisma uses a single simple language that generates SQL table creation statements along with TypeScript typings for the tables which makes it easier for new people to join the project.

#### Why Zod?

Zod is data validation library which also provides typings for the things that validated.
