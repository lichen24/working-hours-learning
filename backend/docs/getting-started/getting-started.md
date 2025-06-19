# Getting started

This page contains information about the technologies we use and guides on how to get started on this project's backend. This document includes links to setup guides for `Windows`, `Linux` and `Mac`.

## Technologies used (external links)

- [Node.js v20.9.0](https://nodejs.org/en)
- [Typescript](https://www.typescriptlang.org/)
- [ESlint](https://eslint.org/)
- [Prettier](https://prettier.io/)
- [Postgresql](https://www.postgresql.org/)
- [Prisma](https://www.prisma.io/)
- [Jest](https://jestjs.io/)
- [Express](https://expressjs.com/)
- [Zod](https://zod.dev/)
- [Bcrypt](https://www.npmjs.com/package/bcrypt)
- [GitLab](https://git.dc.turkuamk.fi/)
- [Code_spell_checker](https://marketplace.visualstudio.com/items?itemName=streetsidesoftware.code-spell-checker)
- [Docker](https://www.docker.com/)

⚠️ **Note**: This project requires `Node.js 20.9.0` to run

## Technical details

- `Node.js` is used to run the backend server and scripts.
- `TypeScript` is the language used for this project.
- **RS256 Json Web Tokens** are used for user authentication.
- `ESlint` and `Prettier` are required to be used for code formatting and problem fixing.
- `Code spell checker` is required for consistency and quality of the project.
- `Prisma` along with `PostgreSQL` is used for database operations.
- Unit tests are run with `Jest`.
- RESTful API is made with `Express`.
- The API uses `Zod` for validation and typings for a nicer developer experience.
- `Bcrypt` is used for hashing passwords.
- `GitLab` is used for version control and project storage.

## Setting up the backend

The links below contain system specific guides on setting up the backend on your machine. There have been problems and misunderstandings with the setup, so make sure you **read the guides properly**.

- [Windows](./windows-guide.md)
- [Linux / Mac](./linux-mac-guide.md)
- [Docker](./docker-setup.md)

## Npm commands

Below are most important used npm commands.

```bash
npm run dev     # Run the development version using Nodemon
npm start       # Run the production build
npm run build   # Build TypeScript into JavaScript
npm run test    # Run unit tests
npm run prettier # Run prettier formatting
```

## Database commands

Below are the most important commands related to the database.

```bash
npx prisma migrate  # Migrate changes made to the database
npx prisma generate # Generate Prisma client, should run after each change in the database
```

[All Prisma commands can be found here](https://www.prisma.io/docs/orm/reference/prisma-cli-reference) (external link)

## Seeding

Seed script will populate the database with our own fake data to use for debugging. Seed helps keep the data constant for every developer, so when a bug or a problem is encountered it should be the same for everyone. For this project we use a custom seed script due to the nature of our data.

Our seeding [documentation](../getting-started/seeding.md)

```bash
npm run seed:up     # Seed the database with pre-generated data
npm run seed:down   # /de-seed the database with pre-generated data
```

External link about [seeding](https://medium.com/@figueroarebekah/a-beginners-guide-to-seeding-data-f348fd9e6bb6)
