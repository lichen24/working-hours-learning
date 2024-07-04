### **Router**

First `express` should be imported. This is used to define and group routes. These routes act as paths through which the application responds to client requests.

Next the `controller` for the related path should be imported. Controller handles route related requests.

After these you can import everything else that is necessary for the route functions.

After imports, a new `router` instance should be created.

Now you can start defining routes. These may include `get`, `post`, `put`, `delete`, `update` routes. Most routes include at least `get` and `post` routes.

#### Router example

```typescript
import express from "express"
import { studentProfileController } from "./studentProfile.controller"

export const studentProfileRouter = express.Router()

studentProfileRouter.get(
  "/:userId",
  studentProfileController.getStudentProfileByUserId
)
studentProfileRouter.post(
  "/:userId",
  studentProfileController.createOrModifyStudentProfile
)
```
