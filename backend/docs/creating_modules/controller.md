### **Controller**

Controller handles `HTTP` requests by using implemented service methods and sending responses back to the client. Using `express` is required. These responses and requests are in the form of `JSON`

`Request` and `Response` should be imported from express to make requests and send responses. In addition `StatusCodes` and the related service should be imported.

Those are the bare minimum imports, depending on needs, there might be many more imports.

Functions here call methods created in the `service` file. These functions will return the data as a `JSON` response and an `HTTP status code`. There are different kinds of returnable status codes (200-OK, 201-Created, 400-Bad Request, etc.).

#### Controller example

```typescript
import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { studentProfileService } from "./studentProfile.service"

const getStudentProfileByUserId = async (req: Request, res: Response) => {
  const studentProfile = await studentProfileService.getStudentProfileByUserId(
    req.params.userId
  )

  res.json(studentProfile)
}

const createOrModifyStudentProfile = async (req: Request, res: Response) => {
  await studentProfileService.createOrModifyStudentProfile(
    req.params.userId,
    req.body
  )

  res.sendStatus(StatusCodes.OK)
}

export const studentProfileController = {
  getStudentProfileByUserId,
  createOrModifyStudentProfile,
}
```
