# Welcome to Project Gate 2.0

This is the root repository where you can find the folders for the backend and the frontend as well as the setup script. Links to the right guides can also be found in this README.

## What is project Gate 2.0

Project Gate 2.0 is our next generation project management environment for TheFIRMA. The goal of the project is to develop a modern software to replace our old environment that is less than ideal. The new version will include greater visuals, more features, better usability and higher security.

## Backend

Documentation folder which contains all of the files below can be found [here](./backend/docs/)

1. [**Getting started**](./backend/docs/getting-started/getting-started.md#getting-started)

   - [Technologies](./backend/docs/getting-started/getting-started.md#technologies-used-external-links)
   - [Technical details](./backend/docs/getting-started/getting-started.md#technical-details)
   - [Setting up](./backend/docs/getting-started/getting-started.md#setting-up-the-backend)
   - [Npm commands](./backend/docs/getting-started/getting-started.md#npm-commands)
   - [Database commands](./backend/docs/getting-started/getting-started.md#database-commands)
   - [Seeding](./backend/docs/getting-started/getting-started.md#seeding)
     - [General](./backend/docs/getting-started/seeding.md#general)
     - [Data file](./backend/docs/getting-started/seeding.md#data-file)
     - [Seed file](./backend/docs/getting-started/seeding.md#seed-file)
     - [Loop examples](./backend/docs/getting-started/seeding.md#for-const-example)

## Frontend

### Getting Started

First off be sure to read the style guide and git commits documentation:

- [Style guide](./frontend/docs/style-guide/style-guide.md)
- [Git commit documentation](./frontend/docs/git-commits/conventional-git-commits.md)

Also be sure to familiarize yourself with the technologies used and how to use them.

To get started with the project, follow these steps:

1. Familiarize yourself with the technologies used and how to use them.
2. Read this README file thoroughly.
3. Set up your coding environment by cloning the repository and installing dependencies:

````bash
# if you want to use ssh
git clone git@git.dc.turkuamk.fi:thefirma/internal/project-gate-2.0.git

# if you want to use https(easiest if you aren't sure what you're doing)
git clone https://git.dc.turkuamk.fi/thefirma/internal/project-gate-2.0.git

cd project-gate-2.0

npm install

Run the React app on your machine:

```bash
npm run dev
````

### Running ESLint

To run ESLint, you have two options:

1. (Recommended) Install the ESLint extension on VSCode and follow the recommended settings.
2. Run the following command:

```bash
npm run lint
```

### Running Prettier

To run Prettier, you have two options:

1. (Recommended) Install the Prettier extension on VS Code and configure it to format the code on save. Here is a guide on how to do it. [How to Use Prettier in Visual Studio Code](https://www.freecodecamp.org/news/how-to-use-prettier-in-visual-studio-code/)
2. Run the following command:

```bash
npm run prettier
```

## Git

- Do not code in the `main` or `dev` branch!
- Make sure you use `feature branches` and code in there:

Follow the documentation

Branches:

- `main` is protected. Only the git owner(s) can merge there. The code in `main` should always be error-free.
- Everyone should send merge requests to `dev`.

## Troubleshooting

If you encounter any issues, try the following steps:

1. Ensure all dependencies are installed by running `npm install`.
2. Check for any linting errors with `npm run lint`.
3. Review the console for any error messages and search for solutions online.
4. If issues persist, consult the project maintainers.

## Final words

Good luck,have fun and remember, coding takes time and theres no need to rush. Prefer good code over fast solutions, you(and everyone else) will thank you later. And if you can't do something, you can always ask for help.
