## Running Backend on Windows

### Prerequisites

- Node.js: Ensure you have Node.js 20.9.0 installed.
- SQL Database: Install an SQL database on your computer. MariaDB is recommended, but MySQL can also be used.

### Steps

1. Clone the Repository

   - Open Git Bash and run the following commands to clone the repository and navigate into the backend directory:

   ```bash
   git clone https://git.dc.turkuamk.fi/cataclysm/pg2.0-backend.git
   cd pg2.0-backend
   ```

2. Install MariaDB

   - Download and install MariaDB from the official website.
   - Follow the installation instructions and set up a root user with a password.

3. Run the Setup Script

   - Make sure to run the setup script using Git Bash:
   - Make the setup script executable if needed:

   ```bash
   chmod +x setup.sh
   ```

   - Run the setup script:

   ```bash
   ./setup.sh {YOUR DATABASE URL HERE}
   ```

   - Example of a database URL: `mysql://username:password@localhost:3306/database_name`
   - Leave the JWT passkey empty when prompted to avoid issues.
   - The setup script must be run in Git Bash.

4. Start the Backend Server

   - To start the backend server, run one of the following commands in Git Bash:
   - For development:

   ```bash
   npm run dev
   ```

   - For production:

   ```bash
   npm start
   ```

## NPM Scripts

Here are some useful npm scripts for development and maintenance:

- `npm run dev`: Run the development version using Nodemon.
- `npm start`: Run the production build.
- `npm run build`: Compile TypeScript into JavaScript.
- `npm run test`: Run unit tests.
- `npm run prettier`: Run Prettier for code formatting.

### Database Scripts

- `npx prisma migrate`: Apply database schema changes.
- `npx prisma generate`: Regenerate the Prisma client after making changes to the schema.
- `npm run seed:up`: Seed the database with pre-generated data.
- `npm run seed:down`: Remove seeded data from the database.

### Troubleshooting

If you encounter issues with the database connection, ensure your database URL is correct and the database server is running.

For MariaDB, if you don't know your root password or it does not work, you can reset it by running:

```bash
sudo mysql
```

Then enter the following commands:

```bash
ALTER USER 'root'@'localhost' IDENTIFIED BY 'newrootpassword';
```

Replace `newrootpassword` with the password you wish to use. Type `quit;` to exit.
