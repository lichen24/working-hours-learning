### **Service**

In `service` the most important imports are tables and client from `prisma` and `validator` from the related path.

Here you will create the functions that fetch data from or modify existing data in the database. Such functions can be getting existing data by using certain identifiers, like IDs, or creating new data in an existing table.

#### Service example

This is not a great example as the `validator` is not in use but it should give some insight into how the content might look like.

```typescript
import { StudentProfile } from "@prisma/client"
import client from "../../../db/prisma"
import { profileValidator } from "./studentProfile.validator"

const getStudentProfileByUserId = async (userId: string) => {
  return await client.studentProfile.findUnique({
    where: { id: userId },
  })
}

const createOrModifyStudentProfile = async (
  userId: string,
  profile: Omit<StudentProfile, "id">
) => {
  await client.studentProfile.upsert({
    where: { id: userId },
    update: profile,
    create: { id: userId, ...profile },
  })
}

export const studentProfileService = {
  getStudentProfileByUserId,
  createOrModifyStudentProfile,
}
```
