# Solution to Prisma error P3014 when using npx prisma migrate command on mac

During setup of the backend a developer encountered this problem while running the [setup.sh script](../getting-started/linux-mac-guide.md#4-configure-setup-script)

Here is how the problem was solved incase it happens again on another developer.

## The error

Error code: [P3014](https://www.prisma.io/docs/orm/reference/error-reference#p3014)

---

Error message:

> Prisma Migrate could not create the shadow database. Please make sure the database user has permission to create databases.
> Read more about the shadow database (and workarounds) at [https://pris.ly/d/migrate-shadow](https://pris.ly/d/migrate-shadow)
> Original error:
> Can't create database 'prisma_migrate_shadow_db_51316f65-3dce-4942-ade4-82e17d24d385' (errno: 2 "No such file or directory")
> 0: schema_core::state::DevDiagnostic
> at schema-engine/core/src/state.rs:276

---

## The cause for the error

In [setup.sh script](../getting-started/linux-mac-guide.md#4-configure-setup-script) it runs npx prisma migrate command which wasn't able to create a [shadow database.](https://www.prisma.io/docs/orm/prisma-migrate/understanding-prisma-migrate/shadow-database)

This didn't succeed in this situation because the database server was running on the background and blocked the creation or access to the new database.

## Solution

Here is how the developer who encountered this problem solved it:

First he ran command to shut down the database server:

```bash
mysqladmin shutdown
```

and then run the [setup.sh script](../getting-started/linux-mac-guide.md#4-configure-setup-script) again. Remember to swap the password part of the command to your own password.

```bash
./setup.sh mysql root:"yourrootpasswordhere@localhost:3306/projectgate
```

In case it throws an error for denied access

---

Error message:

> "Error: Schema engine error:
> Access denied for user 'root'@'localhost'"

---

Do commands:

```bash
mysql.server start
sudo mysql -u root # Use root password here
```

Change password of the root user in db:

```sql
ALTER USER 'root'@'localhost' IDENTIFIED BY 'newrootpassword';
```

Typing `quit` closes the mySQL from the terminal

Then in the backend folder set the [setup.sh script](../getting-started/linux-mac-guide.md#4-configure-setup-script) again and run it.

```bash
chmod +x setup.sh
./setup.sh mysql root:yourpassword@localhost:3306/projectgate # instead of yourpassword use the password you just set for the root user for database
```

Remember to run the seed script which empties the DB and applies migrations and then reseeds it with new dummy data.

```bash
npm run seed
```

This can also be done with separate commands:

```bash
npm run seed:down # Empties DB and applies migrations
npm run seed:up # Seeds the DB with new dummy data
```
