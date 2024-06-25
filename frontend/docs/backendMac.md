# How to run the backend on Mac OS or Linux

## 1. Make sure you have the access to the backend Git Lab

## 2. Read their documentation, on how to run it

## 3. Quick start

```bash
# Clone the repository
git clone https://git.dc.turkuamk.fi/cataclysm/pg2.0-backend.git

# Go into the backend directory
cd pg2.0-backend

```

## 4. Install MariaDB

4.1. Install [Homebrew](https://brew.sh) package manager. If you don't have it.

4.2. Install MariaDB Server.

```bash
brew install mariadb
```

4.3. Start MariaDB Server.

```bash
mysql.server start
```

4.4. Log in as user or root.

```bash
mysql

sudo mysql -u root
```

### 5. Configure ./setup.sh

5.1. Sometimes, you need to make the script executable before you can run it. You can do this with the chmod command:

```bash
chmod +x setup.sh
```

### Update MariaDB (if needed)

First you may need to update your brew installation:

```bash
brew update
```

Then, to upgrade MariaDB Server:

```bash
brew upgrade mariadb
```
