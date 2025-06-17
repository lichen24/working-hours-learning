# How to Run the Backend on MacOS or Linux

## 1. Repository Access

Make sure you have access to the backend GitLab repository called "Cataclysm"

## 2. Clone and Setup

```bash
# Clone the repository
git clone https://git.dc.turkuamk.fi/cataclysm/pg2.0-backend.git

# Go into the backend directory
cd pg2.0-backend
```

## 3. Install PostgreSQL

### 3.1 Install Homebrew

If you don't have [Homebrew](https://brew.sh) package manager, install it first.

### 3.2 Install PostgreSQL

```bash
brew install postgresql@16
```

### 3.3 Start PostgreSQL Service

```bash
brew services start postgresql@16
```

### 3.4 Access PostgreSQL

```bash
psql postgres
```

### 3.5 Create Database and User

While in PostgreSQL prompt:

```sql
-- Create new database
CREATE DATABASE projectgate;

-- Create new user with password
CREATE USER your_username WITH PASSWORD 'your_password';

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE projectgate TO your_username;
```

## 4. Configure Setup Script

### 4.1 Make the setup script executable

```bash
chmod +x setup.sh
```

### 4.2 Run the setup script

```bash
./setup.sh postgresql your_username:your_password@localhost:5432/projectgate
```

## 5. Environment Setup

### 5.1 Create .env file

```bash
cp example.env .env
```

### 5.2 Configure Database Connection

Edit your `.env` file and update the DATABASE_URL:

```bash
DATABASE_URL="postgresql://your_username:your_password@localhost:5432/projectgate"
```

## 6. Database Seeding

### 6.1 Run initial seed

```bash
npm run seed:up
```

### 6.2 If you encounter errors

Reset and reseed the database:

```bash
npm run seed:down
npm run seed:up
```

## Troubleshooting

### Check PostgreSQL Status

```bash
brew services list
```

#### Restart PostgreSQL

```bash
brew services restart postgresql@16
```

#### Port Issues

If port 5432 is already in use:

```bash
lsof -i :5432
brew services stop postgresql@16
brew services start postgresql@16
```
