# Study Track Module

`/api/v1/study-track`

## Fetch all study tracks

### Endpoint

`GET` `/`

### Response

#### Possible Status Codes:

- 200 **OK**
- 404 **Not Found**
  - No study tracks found
- 500 **Internal Server Error**

#### Response Body:

`StudyTrack[]`

```ts
interface StudyTrack {
  id: string
  fullName: string
  shortName: string
}
```

## Fetch a study track by it's ID

### Endpoint

`GET` `/:studyTrackId`

### Permissions

- Authenticated user

### Path Parameters

- `:studyTrackId` - the UUID of a study track

### Validator

- [getStudyTrackByIdValidator](validators.md#getStudyTrackByIdValidator)

### Response

#### Possible Status Codes:

- 200 **OK**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - Study track not found
- 500 **Internal Server Error**

#### Response Body:

`StudyTrack`

```ts
interface StudyTrack {
  id: string
  fullName: string
  shortName: string
}
```

## Create a new study track

### Endpoint

`POST` `/`

### Permissions

- Admin and up

### Validator

- [createStudyTrackValidator](validators.md#createStudyTrackValidator)

### Response

#### Possible Status Codes:

- 201 **Created**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 409 **Conflict**
  - Study track already exists
- 500 **Internal Server Error**

## Delete a study track by its ID

### Endpoint

`DELETE` `/:studyTrackId`

### Path Parameters

- `:studyTrackId` - the UUID of a study track

### Permissions

- Admin and up

### Validator

- [getStudyTrackByIdValidator](validators.md#getStudyTrackByIdValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - Study track not found
- 500 **Internal Server Error**
