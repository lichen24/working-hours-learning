# Welcome to Project Gate 2.0

This is the root repository where you can find the folders for the backend and the frontend as well as the setup script. Links to the right guides can also be found in this README.

## Introduction

Project Gate 2.0 is our next generation project management environment for TheFIRMA. The goal of the project is to develop a modern software to replace our old environment that is less than ideal. The new version will include greater visuals, more features, better usability and higher security.

## Getting Started

Clone the repository and install dependencies:

Recommended for beginners:

```bash
git clone https://git.dc.turkuamk.fi/thefirma/internal/project-gate-2.0.git
```

Alternatively, using SSH:

```bash
git clone git@git.dc.turkuamk.fi:thefirma/internal/project-gate-2.0.git
```

Enter the project directory

```bash
cd project-gate-2.0
```

Open VS Code inside the project folder

```bash
code .
```

### Install VS Code Extensions

To ensure a consistent and efficient development environment, install the following extensions:

- **[Prettier – Code Formatter](./docs/extensions/prettier.md)**
  Automatically formats your code according to defined style rules.

- **[ESLint](./docs/extensions/eslint.md)**
  Highlights and automatically fixes linting issues.

Optionally you can also install Conventional Commits extension to help with git commit messages:

- **[Conventional Commits](./docs/extensions/conventional-commits.md)**
  Helps you write commit messages that follow the Conventional Commits specification.

## Setup

First you need to install either [Docker](https://www.docker.com/get-started/) or [PostgreSQL](https://www.postgresql.org/download/).

For Macbook users who don't want to download docker and somehow want to use postgresql, follow this guide for the postgres setup: [Postgres Setup with Macbook](./docs/mac-guide.md)

QA team should use staging branch and developers should use dev branch in the setup.

After installing `Docker` or `PostgreSQL`. You need to run the setup script.

`NOTE! If you use Docker you need to start the container.`

```bash
cd backend
docker compose up -d
```

You can find more documentation on Docker setup from [Docker setup documentation](./backend/docs/getting-started/docker-setup.md)

After having either `Docker container` running or `PostgreSQL` installed.

You need to run the `setup.sh` script in the `root folder`.
```bash
./setup.sh postgresql postgres:password@localhost:5432/projectgate
```

The setup script will install dependencies for backend and frontend, seed the database with dummy data, create .env files for both and generate JWT keys.

## Backend

Here is listed the backend documentation that is `Mandatory` to read as a backend / fullstack developer. As a frontend developer this is also good to know.

All backend documentation can be found in [backend documentation](./backend/docs/).

- [Technologies](./backend/docs/getting-started/getting-started.md#technologies-used-external-links)
- [Technical details](./backend/docs/getting-started/getting-started.md#technical-details)
- [NPM commands](./backend/docs/getting-started/getting-started.md#npm-commands)
- [Database commands](./backend/docs/getting-started/getting-started.md#database-commands)
- [Style guide](./backend/docs/getting-started/style-guide.md)
- [Seeding](./backend/docs/getting-started/seeding.md)
  - [General](./backend/docs/getting-started/seeding.md#general)
  - [Data file](./backend/docs/getting-started/seeding.md#data-file)
  - [Seed file](./backend/docs/getting-started/seeding.md#seed-file)
  - [Loop examples](./backend/docs/getting-started/seeding.md#for-const-example)

## Frontend

All frontend documentation can be found in [frontend documentation](./frontend/docs/).

Here is listed the backend documentation that is `Mandatory` to read as a frontend / fullstack developer. As a backend developer this is also good to know.

- [Style guide](./frontend/docs/style-guide/style-guide.md)
- [Architecture](./frontend/docs/architecture.md)
- [Components](./frontend/docs/components.md)
- [Structure](./frontend/docs/structure.md)
- [Theme](./frontend//docs/theme.md)

## Git Workflow

This is mandatory for all developers

- Avoid committing directly to the `main` or `dev` branches.
- All development work should happen on [feature branches](./docs/git/feature-branches.md).

Branch policies:

- `main` is protected; only repository owners can merge to it. It should always contain stable, error-free code.
- `dev` and `staging` are also protected; only repository maintainers and owners can merge to them.
- All merge requests should target the `dev` branch.

## Troubleshooting

If you encounter issues:

1. Confirm all dependencies are installed (`npm install`).
2. Run linting checks (`npm run lint`).
3. Check the console for errors and search for solutions online.
4. If problems persist, reach out to the project maintainers.

## Final words

Good luck, have fun, and remember that coding takes time, and there's no need to rush. Prefer good code over fast solutions; you (and everyone else) will thank you later. And if you ever get stuck, you can always ask for help.
