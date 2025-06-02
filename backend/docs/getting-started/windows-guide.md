# Setting up backend on Windows

1. To get started, please make sure you have a PostgreSQL database installed on your machine. The recommended database to use is [PostgreSQL](https://www.postgresql.org/download/), but in the end it's up to your own preference, as long as the database is SQL.

   > ⚠️ **IMPORTANT:** Make sure your PostgreSQL password does **not** end with a special character, otherwise the setup script will fail.

2. Now we can proceed to setting up the project.

   - Open **GitBash** and run the commands below to clone the GitLab repository to your machine.

   ```bash
   git clone https://git.dc.turkuamk.fi/cataclysm/pg2.0-backend.git # Clone this repository
   cd pg2.0-backend # Go into the backend directory
   ```

3. Once you have successfully cloned the repository and navigated to the backend directory, you will need to run the `setup.sh` shell script.

   - Make sure you have **GitBash** open and that you are in the correct directory which is `pg2.0-backend`.
   - Copy and paste the following command into your **GitBash** terminal: `./setup.sh postgresql postgres:password@localhost:5432/projectgate`.
     - **Before running**: Change the `password` field to match the one you used while installing the database earlier.
   - Run the command.

> ⚠️ **IMPORTANT:** When the console prompts you to enter a JWT passkey, leave it empty, or the database will not function correctly.
