### API Docs

The general API doc can be found [here](../../docs/modules/creating_modules.md).

A list of current implemented modules:

- [Application](../../docs/modules/application_module.md)
- [Course](../../docs/modules/course_module.md)
- [Peer assessment](../../docs/modules/peer_assessment_module.md)
- [Playbook](../../docs/modules/playbook_module.md)
- [Project week](../../docs/modules/projectWeek_module.md)
- [Project work](../../docs/modules/projectWork_module.md)
- [Project](../../docs/modules/project_module.md)
- [Self assessment](../../docs/modules/self_assessment_module.md)
- [Skill](../../docs/modules/skill_module.md)
- [Student profile](../../docs/modules/student_profile_submodule.md)
- [Study track](../../docs/modules/study_track_module.md)
- [User](../../docs/modules/user_module.md)

### Git Docs

GitLab commit documentation can be found [here](conventional_git_commits.md).

### Style guide

Style guide docs can be found [here](style_guide.md)

### Technologies used

- Node.js v20.9.0
- Typescript
- ESlint
- MariaDB / MySQL
- ExpressJS
- Jest
- Prisma
- Bcrypt
- Git

### Quick start

⚠️ **Note**: This project requires Node.js 20.9.0 to run

Before you start, install an SQL database on your computer. The recommended database to use is `MariaDB`, but in the end it's up to your own preference, as long as the database is SQL.

Here are some possible SQL databases you can use:

- [MariaDB](https://mariadb.org/download/)
- [MySQL](https://dev.mysql.com/downloads/installer/)

Not recommended, but visually clearer

- [XAMPP](https://www.apachefriends.org/index.html)

⚠️ **Note**: While installing `XAMPP` uncheck everything else except `XAMPP` and `phpMyAdmin`. Those extras are mostly useless for this project.

Name your branch `firstname-dev`. This is not conventional, but it is a school project and this way it is known who is making changes.

```bash
$ git clone https://git.dc.turkuamk.fi/cataclysm/pg2.0-backend.git # Clone this repository
$ cd pg2.0-backend # Go into the backend directory
```

If you're using Windows, run the `./setup.sh {YOUR DATABASE URL HERE}` file using git bash inside the backend directory. If you're using linux you can just run the file as is.

When the console asks you about a `JWT` passkey, leave it empty or there might be problems.

#### ./setup.sh HAS TO BE RUN IN GIT BASH!

Most of the time your database url should look something like this `mysql username:password@localhost:3306/database_name`. Just change `username`, `password`(if it exists) to match yours. `Database name` can be whatever you want, but it is recommended to use projectgate.

### Npm scripts

```bash
$ npm run dev # Run the development version using Nodemon
$ npm start # Run the production build
$ npm run build # Build TypeScript into JavaScript
$ npm run test # Run unit tests
$ npm run prettier # Run prettier formatting
```

### Database scripts

```bash
npx prisma migrate # Migrate changes made to the database
npx prisma generate # Generate Prisma client, should run after each change in the database
npm run seed:up/seed:down # Seed/de-seed the database with pre-generated data
```

More about [seeding](../seeding.md)

### Technical Details

This project uses **RS256 Json Web Tokens** for user authtentication.
For database operations [Prisma](https://www.prisma.io/) along with **MariaDb/MySQL** is used.
Unit tests are run with [Jest](https://jestjs.io/). RESTful API is made with [Express](https://expressjs.com/).
The API uses [Zod](https://zod.dev/) for validation and typings for a nicer developer experience.
