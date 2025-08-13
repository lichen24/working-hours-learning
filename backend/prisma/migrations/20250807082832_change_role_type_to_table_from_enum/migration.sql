-- 1️⃣ Create the new role_type table
CREATE TABLE "role_type" (
    "name" TEXT PRIMARY KEY,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 2️⃣ Populate role_type table from existing enum values
INSERT INTO "role_type" ("name")
SELECT DISTINCT type::text
FROM "roles";

-- 3️⃣ Add a temporary nullable column for the new type
ALTER TABLE "roles" ADD COLUMN "new_type" TEXT;

-- 4️⃣ Backfill new_type from old enum column
UPDATE "roles" SET "new_type" = type::text;

-- 5️⃣ Ensure no NULLs remain (optional sanity check)
-- SELECT * FROM "roles" WHERE "new_type" IS NULL;

-- 6️⃣ Make new_type NOT NULL
ALTER TABLE "roles" ALTER COLUMN "new_type" SET NOT NULL;

-- 7️⃣ Add foreign key constraint to role_type
ALTER TABLE "roles"
ADD CONSTRAINT "roles_new_type_fkey"
FOREIGN KEY ("new_type") REFERENCES "role_type" ("name")
ON DELETE RESTRICT ON UPDATE CASCADE;

-- 8️⃣ Drop old type column
ALTER TABLE "roles" DROP COLUMN "type";

-- 9️⃣ Rename new_type to type
ALTER TABLE "roles" RENAME COLUMN "new_type" TO "type";

-- 🔟 Drop the old enum type
DROP TYPE "RoleType";
