# Skill Module

`/api/v1/skill`

## List Skills

Endpoint: `GET /:trackTypes`

Retrieves a list of all skills filtered by track type (study, competence, or all).

**Query Parameters:**

- `trackTypes`: The type of track to filter the skills by. Possible values are `study`, `competence`, or `all`.

**Responses:**

- 200 OK
- 500 Internal Server Error
