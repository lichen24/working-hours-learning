# Documentation File Structure Guide

This short guide explains how to create documentation for new modules and outlines the basic steps to follow.

**Always use the base templates to keep documentation consistent and organized.**

## How to Create Documentation for a New Module

1. Inside the `modules` directory, create a new folder named after the module you want to document.

2. Go to the `creating-modules/templates` directory.

3. Copy all the template files from the `templates` folder and paste them into your new module folder.

This will give you a ready-made base to start your module documentation.

> **NOTE:** If your module has submodules, create a separate folder for each submodule inside the main module.

## The Module Template

This section explains all the fields in the module template to help clear up any confusion.

### Endpoint

This one is pretty simple. Just show the HTTP method and the route.

For example, if the route is a GET `/course/:userId`, you would write it like this:

`GET` `/course/:userId`

### Path Parameter(s)

This section highlights all the path parameters for the endpoint and provides a brief description of each. The goal is to remove any ambiguity and make the documentation easier to scan.

For example, if the endpoint is `/X/:courseId/:role`, you would document the parameters like this:

- `:courseId` - the UUID of a course
- `:role` - the name of the role

**_If the endpoint does not have any path parameters, you may omit this section._**

### Query Parameter(s)

This section lists links to all the query parameters supported by the endpoint. These are usually enums already defined in `enums.md`, so always check there before introducing a new one.

Example:

**Required:**

- QUERY_FIELD: `[ENUM_NAME](enums.md#ENUM_NAME)`

**Optional:**

- QUERY_FIELD: `[ENUM_NAME](enums.md#ENUM_NAME)`

> **NOTE:** Make sure to label each query as either required or optional.

**_If the endpoint doesn't use any query parameters, you may omit this section._**

### Permissions

This section lists the minimum required clearance level to access the current endpoint.

Examples of permission levels:

1. SuperAdmin only
2. Admin and up
3. Authenticated user

**_If no clearance is required, meaning that the endpoint is public to all users, you may omit this section._**

### Validator

This section includes a link to the Zod validator for the current endpoint. Validators should be defined in a separate file and organized using headings for direct linking.

The goal is to reduce clutter in the main documentation while still making it easy to jump to a validator when needed.

An example of how to define a link:

- `[LINK_TO_VALIDATOR](FILE_NAME_HERE.md#VALIDATOR_NAME_HERE)`

**_If the current endpoint does not use a validator, you may omit this section._**

### Response

This section clearly defines all possible status codes for the endpoint, along with a detailed description of the response body, if any.

#### Possible Status Codes

List all potential response codes the endpoint might return. This helps the frontend handle specific error types, which is crucial for properly notifying users about success or failure.

**Common status codes you might encounter include:**

- 200 **OK**
- 201 **Created**
- 204 **No Content**
- 400 **Bad Request**
- 401 **Unauthorized**
- 403 **Forbidden**
- 404 **Not Found**
- 409 **Conflict**
- 500 **Internal Server Error**

> **NOTE:** Always list the status codes in ascending order.

#### Response Body

Provide an inline definition of the type the endpoint returns, so the frontend knows what fields to expect.

Whether the response is a single object or an array, make it clear by using either `RETURN_TYPE` or `RETURN_TYPE[]` accordingly.

If some fields are nested, define those nested types in a separate `subtypes.md` file and include links to them below the inline response type.

Example:

`RETURN_TYPE[]`

```ts
interface RETURN_TYPE {
  FIELD_1: string
  FIELD_2: number
  NESTED_FIELD_1: NESTED_TYPE_1
  NESTED_FIELD_2: NESTED_TYPE_2
}
```

- `NESTED_FIELD_1: [NESTED_TYPE_1](subtypes.md#NESTED_TYPE_NAME)`
- `NESTED_FIELD_2: [NESTED_TYPE_2](subtypes.md#NESTED_TYPE_NAME)`

**_You may omit the "Response Body" -section if the endpoint returns no data other than a status code._**
