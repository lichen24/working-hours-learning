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
$ git clone https://git.dc.turkuamk.fi/cataclysm/pg2.0-backend.git # Clone this repository
$ cd pg2.0-backend # Go into the backend directory
```

If you're using Windows, run the `./setup.sh {YOUR DATABASE URL HERE}` file using git bash inside the backend directory. If you're using linux you can just run the file as is.

### Npm scripts

```bash
$ npm run dev # Run the development version using Nodemon
$ npm start # Run the production build
$ npm run build # Build TypeScript into JavaScript
$ npm run test # Run unit tests
$ npm run prettier # Run prettier formatting
```

### Technical Details

This project uses **RS256 Json Web Tokens** for user authtentication. 
For database operations [Prisma](https://www.prisma.io/) along with **MariaDb/MySQL** is used. 
Unit tests are run with [Jest](https://jestjs.io/). RESTful API is made with [Express](https://expressjs.com/). 
The API uses [Zod](https://zod.dev/) for validation and typings for a nicer developer experience. 

https://gist.github.com/qoomon/5dfcdf8eec66a051ecd85625518cfd13