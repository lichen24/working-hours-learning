# Competence Track Module

`/api/v1/competence-track`

## Fetch all competence tracks

### Endpoint

`GET` `/`

### Response

#### Possible Status Codes:

- 200 **OK**
- 404 **Not Found**
  - No competence tracks found
- 500 **Internal Server Error**

#### Response Body:

`CompetenceTrack[]`

```ts
interface CompetenceTrack {
  id: string
  fullName: string
  shortName: string
}
```

## Fetch a competence track by ID

### Endpoint

`GET` `/:competenceTrackId`

### Path Parameters

- `:competenceTrackId` - the UUID of a competence track

### Validator

- [getCompetenceTrackValidator](validators.md#getCompetenceTrackValidator)

### Response

#### Possible Status Codes:

- 200 **OK**
- 400 **Bad Request**
  - Request validation failed
- 404 **Not Found**
  - Competence track not found
- 500 **Internal Server Error**

#### Response Body:

`CompetenceTrack`

```ts
interface CompetenceTrack {
  id: string
  fullName: string
  shortName: string
}
```

## Create a competence track

### Endpoint

`POST` `/`

### Permissions

- Admin or up

### Validator

- [createCompetenceTrackValidator](validators.md#createCompetenceTrackValidator)

### Response

#### Possible Status Codes:

- 201 **Created**
- 400 **Bad Request**
  - Competence track name already in use
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 500 **Internal Server Error**

## Update a competence track by ID

### Endpoint

`PUT` `/:competenceTrackId`

### Path Parameters

- `:competenceTrackId` - the UUID of a competence track

### Permissions

- Admin or up

### Validator

- [updateCompetenceTrackValidator](validators.md#updateCompetenceTrackValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Competence track name already in use
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - Competence track not found
- 500 **Internal Server Error**

## Delete a competence track by ID

### Endpoint

`DELETE` `/:competenceTrackId`

### Path Parameters

- `:competenceTrackId` - the UUID of a competence track

### Permissions

- Admin or up

### Validator

- [getCompetenceTrackValidator](validators.md#getCompetenceTrackValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - Competence track not found
- 500 **Internal Server Error**
