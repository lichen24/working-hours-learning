# **Routes**

The `routes` files define the routes of the application. We are using `Express` to assist this routing, as with `Express` we can handle client- and server-side routing.

The first import is `Express`, this will allow us to create an instance of a router. Which in turn will allow us to use the routes we will be creating.

If the action is restricted, for example user has to be admin, `permissionMiddleware` and `authMiddleware` have to be imported to check user access level. `authMiddleware` finds the user's token and checks if it is valid. If it is valid `permissionMiddleware` checks if the user has been given the necessary access rights.

`Validator` and API specific validator, `competenceTrackValidator` in the example below, will validate the data being handled before the data is sent forward.

`Controller`, in the example below `competenceTrackController`, is imported to pair the `controller` functions with the proper routes. For example `updateCompetenceTrack` is called when the `put` route is used.

After imports, a new `router` instance has to be created.

Now you can start defining routes. These may include `get`, `post`, `put`, `delete` routes. Most routes include at least `get` and `post` routes.

## Router example

```typescript
import express from "express"
import { competenceTrackController } from "./competenceTrack.controller"
import { validator } from "../../middleware/validator"
import { competenceTrackValidator } from "./competenceTrack.validator"
import { permissionMiddleware } from "../../middleware/permission"
import { authMiddleware } from "../../middleware/auth"

export const competenceTrackRouter = express.Router()

// Get all competence tracks
competenceTrackRouter.get("/", competenceTrackController.getAllCompetenceTracks)

//Get competence track by it's ID
competenceTrackRouter.get(
  "/:id",
  validator(competenceTrackValidator.getCompetenceTrackValidator),
  competenceTrackController.getCompetenceTrackById
)

// Create a new competence track
competenceTrackRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(competenceTrackValidator.createCompetenceTrackValidator),
  competenceTrackController.createNewCompetenceTrack
)

//Update existing competence track by it's ID
competenceTrackRouter.put(
  "/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(competenceTrackValidator.updateCompetenceTrackValidator),
  competenceTrackController.updateCompetenceTrack
)

//Delete competence track by it's ID
competenceTrackRouter.delete(
  "/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(competenceTrackValidator.getCompetenceTrackValidator),
  competenceTrackController.deleteCompetenceTrack
)
```
