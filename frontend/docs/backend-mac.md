# Backend Setup (Without Docker)

Setting up the backend without Docker requires manual installation of PostgreSQL and database configuration. If you prefer a simpler setup, consider using Docker instead.

## Prerequisites

### Install Homebrew

If you don't have [Homebrew](https://brew.sh) package manager installed:

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

## PostgreSQL Setup

### 1. Install PostgreSQL

```bash
brew install postgresql@17
```

### 2. Start PostgreSQL Service

```bash
brew services start postgresql@17
```

### 3. Create Database and User

Access PostgreSQL:

```bash
psql postgres
```

In the PostgreSQL prompt, run:

```sql
-- Create database
CREATE DATABASE projectgate;

-- Create user (replace with your preferred credentials)
CREATE USER your_username WITH PASSWORD 'your_password';

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE projectgate TO your_username;

-- Exit PostgreSQL
\q
```

### 4. Run Setup Script

Now you can use the setup script in the project root with your database connection string:

```bash
./setup.sh postgresql your_username:your_password@localhost:5432/projectgate
```

For example, if your username is `postgres` and password is `password`:

```bash
./setup.sh postgresql postgres:password@localhost:5432/projectgate
```

The setup script will handle database migrations and seeding automatically.

## Troubleshooting

### Check PostgreSQL Status

```bash
brew services list | grep postgresql
```

### Restart PostgreSQL

```bash
brew services restart postgresql@17
```

### Port Conflicts

If port 5432 is already in use:

```bash
# Check what's using the port
lsof -i :5432

# Stop and restart PostgreSQL
brew services stop postgresql@17
brew services start postgresql@17
```

### Database Issues

If you encounter database errors, reset and re-seed:

```bash
npm run seed
```

### Common Issues

- **Connection refused**: Ensure PostgreSQL service is running
- **Database does not exist**: Re-run the database creation steps
- **Permission denied**: Check user privileges with `GRANT ALL PRIVILEGES`

## Why Docker is Recommended

Docker simplifies this entire process by:

- Automatically handling PostgreSQL installation and configuration
- Eliminating manual database setup steps
- Reducing potential configuration conflicts
