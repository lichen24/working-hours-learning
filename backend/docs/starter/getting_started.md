### API Docs

The general API doc can be found [here](https://git.dc.turkuamk.fi/cataclysm/pg2.0-backend/-/blob/dev/docs/modules/creating_modules.md?ref_type=heads).

A list of current implemented modules:

- [Application](https://git.dc.turkuamk.fi/cataclysm/pg2.0-backend/-/blob/dev/docs/modules/application_module.md?ref_type=heads)  
- [Course](https://git.dc.turkuamk.fi/cataclysm/pg2.0-backend/-/blob/dev/docs/modules/course_module.md?ref_type=heads)
- [Peer assessment](https://git.dc.turkuamk.fi/cataclysm/pg2.0-backend/-/blob/dev/docs/modules/peer_assessment_module.md?ref_type=heads)
- [Playbook](https://git.dc.turkuamk.fi/cataclysm/pg2.0-backend/-/blob/dev/docs/modules/playbook_module.md?ref_type=heads)
- [Project week](https://git.dc.turkuamk.fi/cataclysm/pg2.0-backend/-/blob/dev/docs/modules/projectWeek_module.md?ref_type=heads)
- [Project work](https://git.dc.turkuamk.fi/cataclysm/pg2.0-backend/-/blob/dev/docs/modules/projectWork_module.md?ref_type=heads)
- [Project](https://git.dc.turkuamk.fi/cataclysm/pg2.0-backend/-/blob/dev/docs/modules/project_module.md?ref_type=heads)
- [Self assessment](https://git.dc.turkuamk.fi/cataclysm/pg2.0-backend/-/blob/dev/docs/modules/self_assessment_module.md?ref_type=heads)
- [Skill](https://git.dc.turkuamk.fi/cataclysm/pg2.0-backend/-/blob/dev/docs/modules/skill_module.md?ref_type=heads)
- [Student profile](https://git.dc.turkuamk.fi/cataclysm/pg2.0-backend/-/blob/dev/docs/modules/student_profile_submodule.md?ref_type=heads)
- [Study track](https://git.dc.turkuamk.fi/cataclysm/pg2.0-backend/-/blob/dev/docs/modules/study_track_module.md?ref_type=heads)
- [User](https://git.dc.turkuamk.fi/cataclysm/pg2.0-backend/-/blob/dev/docs/modules/user_module.md?ref_type=heads)

### Git Docs

GitLab commit documentation can be found [here](https://git.dc.turkuamk.fi/cataclysm/pg2.0-backend/-/blob/dev/docs/conventional_git_commits.md?ref_type=heads).

### Style guide

Style guide docs can be found [here](https://git.dc.turkuamk.fi/cataclysm/pg2.0-backend/-/blob/dev/docs/conventional_coding.md?ref_type=heads)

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

### Quickstart

⚠️ **Note**: This project requires Node.js 20.9.0 to run

Name your branch `firstname-dev`. This is not conventional, but it is a school project and this way it is known who is making changes.

```bash
$ git clone https://git.dc.turkuamk.fi/cataclysm/pg2.0-backend.git # Clone this repository
$ cd pg2.0-backend # Go into the backend directory
```

If you're using Windows, run the `./setup.sh {YOUR DATABASE URL HERE}` file using git bash inside the backend directory. If you're using linux you can just run the file as is.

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
npm run seed # Seed the database with pre-generated data
```

### Technical Details

This project uses **RS256 Json Web Tokens** for user authtentication.
For database operations [Prisma](https://www.prisma.io/) along with **MariaDb/MySQL** is used.
Unit tests are run with [Jest](https://jestjs.io/). RESTful API is made with [Express](https://expressjs.com/).
The API uses [Zod](https://zod.dev/) for validation and typings for a nicer developer experience.

### Security Details - WHAT TO KNOW FOR FILLING AND FILL ME

Whitelist is needed for file formats that are to be saved in database, example for image files and document files.
Make sure you cant just take admin cookie
Maybe store token also in back end for login and for session for extra security ????
OWASP TOP 10 CHECK
