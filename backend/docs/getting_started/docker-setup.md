# Docker Setup for running Database

**This is a simple guide to setting up a PostgresSQL database using Docker.**

Last updated: 2025-03-05

## TLDR

```bash
# Change your .env file to:
DATABASE_URL="postgresql://root:password@localhost:5432/projectgate"

# Navigate to your project root directory
cd /pathToYourProject/pg2.0-backend

# In the project root start the container
docker compose up -d

# Run the seed command
npm run seed

```

## Installation Instructions & Pre-requisites

## For MacOS

1. Install Docker Desktop from <https://docs.docker.com/desktop/setup/install/mac-install/>

### Option 2 for MacOS

1. Install Homebrew from <https://brew.sh/>
2. Install Docker using Homebrew

```bash
brew update
brew install docker
```

## For Linux

```bash
Your're on your own, you use Linux, you know what you're doing.
With love from a fellow Linux user.
```

## For Windows

1. Install Linux for your computer, you'll thank me later.
   If that's not an option, you can install Docker Desktop from <https://docs.docker.com/desktop/setup/install/windows-install/>

## Environment Configuration

Make sure you have a .env file in the root of your project with the following configuration

```bash
DATABASE_URL="postgresql://postgres:password@localhost:5432/projectgate"
```

It has to match with the configuration in the docker-compose.yaml file

If port 5432 is already in use, probably PostgreSQL is already running in that port, you have to stop it before running the docker compose command.
To stop it:

### Windows

```bash
net stop postgresql-x64-17 # or whatever version you have
```

### Linux

```bash
sudo systemctl stop postgresql
```

### MacOS

```bash
sudo brew services stop postgresql@16 # or whatever version you have
```

## Running with Docker Compose

Double check that a "docker-compose.yaml" file exists in the root directory of your project.

To start the containers:

```bash
# Navigate to your project root directory
cd /pathToYourProject/pg2.0-backend

# Start the container
docker compose up -d
```

**Remember to re-seed the database after starting the container first time.**

You can seed the database normally without any hassle.

```bash
npm run seed
```

To verify containers are running:

```bash
# This shows EVERY container running on your machine
docker compose ps
```

To stop the containers:

```bash
docker compose down
```

## Issues?

If you have any issues, please refer to the official Docker documentation at <https://docs.docker.com/>
