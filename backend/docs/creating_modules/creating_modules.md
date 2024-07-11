# Creating modules

This document will go through the steps in creating modules for our backend. The backend is organized into different modules and possible sub-modules, each containing features specific to those modules.

You are **required** to write documentation for each route you complete. This will make sure you understand the code you have written, lessen errors and help new people get on board quicker.

**Always remember to register the route in index.ts file.**

All route structures are organized in the same way. First is GETALL, otherGETs, POST, PUT, DELETE

## Folder structure

The following image is a good example on how to set up backend folder structure. There are no extra/unnecessary folders, and folders and files are not too nested. It is unavoidable to nest folders, but there should **never** be any unnecessary nesting. The same rules as in coding apply to folders as well, if you are planning to nest one step further, think if that is the most optimal.

![Folder structure](./folder_structures.png)

## Creating backend routes

These files create and handle the connections, data handling and data modifications between database and frontend.

Below are links to guides for creating each file.

- [Controller](./controller.md)
- [Routes](./routes.md)
- [Service](./service.md)
- [Validator](./validator.md)
- [Utils](./utils.md)

## Documentation file structure

Below you will find guidelines for creating documentation for our API. Everyone is expected to follow this, so the documentation stays unified and easy to understand for anyone looking at it.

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
