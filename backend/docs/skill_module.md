# Skill Module

`/api/v1/skill`

## List Skills

Endpoint: `GET /:trackTypes`

Retrieves a list of all skills filtered by track type (study, competence, or all).

**Path Parameters:**

- `trackTypes`: The type of track to filter the skills by. Possible values are `study`, `competence`, or `all`.

**Response:**

- 200 OK
- 500 Internal Server Error

## Service Functions

`skillService.getAllSkills`

Retrieves all skills from the database.

**Returns:**

- `Array`: A list of skills.

## Routes

- skill.routes.ts

Defines the route for retrieving skills based on track type.

Endpoint: `GET /:trackTypes(^(study|competence|all)$)`

**Middleware:**

- `None`

**Description:**

- Calls `skillService.getAllSkills` to retrieve the list of skills and returns the result as a JSON response.
