# StudyTrack Module

`/api/v1/studyTrack`

## List Study and Competence Tracks

**Endpoint:** `GET /:trackTypes`

Description: Retrieves a list of study tracks, competence tracks, or both based on the specified track type.

**Path Parameters:**

- `trackTypes`: The type of track to filter by. Possible values are `study`, `competence`, or `all`.

**Responses:**

- 200 OK
- 500 Internal Server Error

## Service Functions

## `studyTrackSevice.getAllStudyTracks`

Retrieves all study tracks from the database.

**Returns:**

- `Array`

## `studyTrackSevice.getAllCompetenceTracks`

Retrieves all competence tracks from the database.

**Returns:**

- `Array`

## Routes

## `studyTrack.routes.ts`

Defines the route for retrieving study and competence tracks based on track type.

**Endpoint:**

- `GET /:trackTypes(^(study|competence|all)$)`

**Middleware:**

- None

**Description:**

Calls the appropriate service functions to retrieve the list of tracks and returns the result as a JSON response.