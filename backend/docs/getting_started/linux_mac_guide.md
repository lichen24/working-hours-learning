# How to run the backend on Mac OS or Linux

## Install MariaDB

1. If you have not yet, install [Homebrew](https://brew.sh) package manager

2. Install `MariaDB` Server.

   ```bash
   brew install mariadb
   ```

3. Start `MariaDB` Server.

   ```bash
   mysql.server start
   ```

4. Log in as root.

   ```bash
   sudo mysql -u root
   ```

### In case you don't know your root password or it does not work

- While you are logged in as root run the following `mysql` command

  ```bash
  ALTER USER 'root'@'localhost' IDENTIFIED BY 'newrootpassword';
  ```

  Replacing `newrootpassword` with the password you wish to use for the `MariaDB` root user. Most commonly used passwords for these safe environments are `root`, `1234` or `asd`.

- Type `quit;` to exit MySql

## Setting up Git

```bash
# Clone the repository
git clone https://git.dc.turkuamk.fi/cataclysm/pg2.0-backend.git

# Go into the backend directory
cd pg2.0-backend
```

## Configure ./setup.sh

1. Sometimes, you need to make the script executable before you can run it. You can do this with the chmod command:

   ```bash
   chmod +x setup.sh
   ```

2. Run the setup.sh script and replace `yourpassword` with the password you have set for `MariaDB`

   ```bash
   ./setup.sh mysql root:yourpassword@localhost:3306/projectgate
   ```

### Update MariaDB (if needed)

---

1. First you may need to update your brew installation:

   ```bash
   brew update
   ```

2. Update `MariaDB` Server:

   ```bash
   brew upgrade mariadb
   ```

## Create .env file out of example.env

```bash
cp example.env .env\n
```
