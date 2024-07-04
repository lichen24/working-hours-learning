# Creating Modules

[Folder structure](#folder-structure)

[Module file structure](#module-file-structure)

- [Controller](#controller)
  - [Example](#controller-example)
- [Router](#router)
  - [Example](#router-example)
- [Service](#service)
  - [Example](#service-example)
- [Validator](#validator)
  - [Example](#validator-example)

[Doc file structure](#doc-file-structure)

- [Examples](#doc-file-example)

## Folder structure

The backend is organized into different modules, each containing a feature and its possible sub-modules. Example:

src/modules/users/

- user.controller.ts
- user.routes.ts
- user.service.ts
- user.validation.ts // If required for validating requests

If you want to create modules, you can use these modules as an example.

See example folder [here](../../src/modules/users/)

**Remember to register the route in index.ts file**

## Doc file structure

### Name of module

`/api/v1/module_name`

Example: `/api/v1/user`

### Name of endpoint

**Endpoint:** `TYPE /route`  
Write the endpoint route.  
 Example: `GET /:userId`

**Path parameters:**

- `parameter`: Explain parameter

**Query parameters:**

List query parameters if there are any.

**Response:**

List possible responses.  
Examples:

- 200 OK
- 500 Internal Server Error

**JSON response examples:**

Type example is enough, but a proper JSON response with fake data would be better.

```typescript
{
    id: string,
    firstName: string,
    lastName: string,
    email: string,
    bio: string,
    privilege: Privilege,
    lastLogin: Date,
}
```

### Submodules

Submodules should be mentioned here if there are any. There should also be a link to the documentation.

### Doc file example

Here are a few different examples how the module docs have been created:

- [Peer assessment](../../docs/modules/peer_assessment_module.md)
- [User](../../docs/modules/user_module.md)
- [Project](../../docs/modules/project_module.md)
