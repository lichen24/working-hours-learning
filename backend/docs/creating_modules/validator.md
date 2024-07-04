### **Validator**

In this project we are using `zod` library for data validation. This library makes sure the data sticks to the format we expect.

Most of the time only `zod` is being imported. There might be additional imports depending on use-case.

#### Validator example

In the past we used `bigint` as IDs but that was causing problems as it had to be converted to `string` at some point to properly handle IDs. We are now using `UUID (Universally Unique Identifiers)` as it is much simpler to handle.

```typescript
import { z } from "zod"
import { userValidator } from "../user.validator"

const updateProfileValidator = z.object({
  body: z.object({
    studyTrackId: z.string().uuid(),
    competenceTrackId: z.string().uuid(),
    enrollmentYear: userValidator.enrollmentYearValidator,
  }),
})

export const profileValidator = {
  updateProfileValidator,
}
```
