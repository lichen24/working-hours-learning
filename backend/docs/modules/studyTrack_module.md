# StudyTrack Module

`/api/v1/studyTrack`

## List Study and Competence Tracks

**Endpoint:** `GET /:trackTypes`

Description: Retrieves a list of study tracks, competence tracks, or both based on the specified track type.

**Query Parameters:**

- `trackTypes`: The type of track to filter by. Possible values are `study`, `competence`, or `all`.

**Responses:**

- 200 OK
- 500 Internal Server Error
