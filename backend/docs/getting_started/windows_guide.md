# Setting up backend on Windows

1. Before everything else make sure you have an SQL database installed on your machine. The recommended database to use is `MariaDB`, but in the end it's up to your own preference, as long as the database is SQL.

   Here are some possible SQL databases you can use:

   - [MariaDB](https://mariadb.org/download/)
   - [MySQL](https://dev.mysql.com/downloads/installer/)

   Harder to learn and set up but visually clearer:

   - [XAMPP](https://www.apachefriends.org/index.html)

   ⚠️ **Note**: While installing `XAMPP` uncheck everything else except `XAMPP` and `phpMyAdmin`. Those extras are not required for this project.

2. Now you can start setting up your `Git` branch.

   - Name your branch `firstname-dev`.

     - This is not a normally used practice, but because this is a school project it will make it easier for project members to stay up to date on other members' work.

   - Open **GitBash** and run the commands below to clone the `GitLab` repository to your machine.

   ```bash
   git clone https://git.dc.turkuamk.fi/cataclysm/pg2.0-backend.git # Clone this repository
   cd pg2.0-backend # Go into the backend directory
   ```

3. Once you have successfully cloned the repository and navigated to the backend directory you will need to run `./setup.sh` shell script.

   - Make sure you have **GitBash** open and that you are in the correct directory, which is `pg2.0-backend`.
   - Run `./setup.sh postgresql username:password@localhost:5432/projectgate` command in the **GitBash**.
     - **Note**: Change `username` and `password` to match the ones used while installing the database.

⚠️ **IMPORTANT**: When the console asks you about a `JWT` passkey, leave it empty or the database will not function properly.
