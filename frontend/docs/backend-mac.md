# How to run the backend on Mac OS or Linux

## 1. Make sure you have access to the backend Git Lab called "Cataclysm"

## 2. Read their documentation on how to run it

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

4.4. Log in as root.

```bash
sudo mysql -u root
```

## 5. Configure ./setup.sh

5.1. Sometimes, you need to make the script executable before you can run it. You can do this with the chmod command:

```bash
chmod +x setup.sh
```

5.2. Run the setup.sh sricpt

```bash
./setup.sh mysql root:root@localhost:3306/projectGate
```

### Incase you don't know your root password or it does not work

Change your MySql password

```bash
sudo mysql
```

Then enter your Mac user password

```bash
ALTER USER 'root'@'localhost' IDENTIFIED BY 'newrootpassword';
```

Replacing newrootpassword with the password you wish to use for the MariaDB root user.

Type `quit;` to exit MySql

### Update MariaDB (if needed)

First you may need to update your brew installation:

```bash
brew update
```

Then, to upgrade MariaDB Server:

```bash
brew upgrade mariadb
```

## 6. Create .env file out of example.env

```bash
cp example.env .env\n
```

## 7. Seed

```bash
npm run seed:up
```

### If there is some error in the backend, remember to try this

```bash
npm run seed:down

npm run seed:up
```
