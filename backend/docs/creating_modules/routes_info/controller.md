# **Controller**

Controller handles `HTTP` requests by using implemented service methods and sending responses back to the client. Using `Express` is required. These responses and requests are in the form of `JSON`

`Request` and `Response` should be imported from `Express` to make requests and send responses. In addition `StatusCodes` and `RequestError` should be imported for error handling. Using these removes the need to use `try-catch` blocks. `Zod` validation should be called in this file. Finally related `service` method has to be imported for use.

Functions here call methods created in the `service` file. These functions will return the data as a `JSON` response and an `HTTP status code`. There are different kinds of returnable status codes (200-OK, 201-Created, 400-Bad Request, etc.).

## Controller example

```typescript
import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { RequestError } from "../../utils/errors"
import { applicationService } from "./application.service"
import { applicationValidator } from "./application.validator"

/**
 * Function to create new application to project
 *
 * Responds with CREATED(201)
 */
const createApplication = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof applicationValidator.createApplicationValidator
  >["body"]

  const positionsOpen = await applicationService.getProjectPositionsOpenCount({
    id: body.openPositionId,
  })

  if (positionsOpen === 0) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "There are no open positions for this role!"
    )
  }

  const openPositionOnProject = await applicationService.getOpenPositionById({
    id: body.openPositionId,
  })

  const data = {
    body: body.body,
    priority: body.priority,
    projectId: openPositionOnProject.projectId,
    applicantId: req.user!.userId,
    roleId: openPositionOnProject.roleId,
  }

  await applicationService.createApplication(data)

  res.sendStatus(StatusCodes.CREATED)
}

/**
 * Function to get application by it's ID as PM or higher permissions
 * Takes application's ID from URL parameters
 *
 * Responds with OK(200) and a json object of the application
 */
const getApplication = async (req: Request, res: Response) => {
  const { id } = req.params as z.infer<
    typeof applicationValidator.getApplicationValidator
  >["params"]

  const application = await applicationService.getApplicationById({
    id,
  })

  res.status(StatusCodes.OK).json(application)
}

export const applicationController = {
  createApplication,
  getApplication,
}
```
