# Creating modules

This document will go through the steps in creating modules for our backend. The backend is organized into different modules and possible sub-modules, each containing features specific to those modules.

You are **required** to write documentation for each route you complete. This will make sure you understand the code you have written, lessen errors and help new people get on board quicker.

> **NOTICE:** Always remember to register a new route in the `index.ts` file.

A short guide to creating new documentation for modules can be found [here](./module-documentation-guide.md).

## Folder structure

The following image is a good example on how to set up backend folder structure. There are no extra/unnecessary folders, and folders and files are not too nested. It is unavoidable to nest folders, but there should **never** be any unnecessary nesting. The same rules as in coding apply to folders as well, if you are planning to nest one step further, think if that is the most optimal.

![Folder structure](./folder-structures.png)

## Creating backend routes

These files create and handle the connections, data handling and data modifications between database and frontend.

By default the user needs to be logged in to access anything else other than login and register pages.

Below are links to guides for creating each file.

- [Controller](./routes-info/controller.md)
- [Routes](./routes-info/routes.md)
- [Service](./routes-info/service.md)
- [Validator](./routes-info/validator.md)
- [Utils](./routes-info/utils.md)

## Route structure in files

All the files are organized in the same way. The first function in `controller` and `service` has to be `getAll`, if it's defined.

Following that are all other `GET` functions, like `getById` and `get{X}ById`.

After all the `GET` functions come `POST` functions. The last two are `PUT` and `DELETE`, in this order.

To summarize:

1. **GET** (getAll's before anything else)
2. **POST**
3. **PUT**
4. **DELETE**

Example:

```ts
const getAll = async (/*...*/) => {
  // ...
}

const getById = async (/*...*/) => {
  // ...
}

const getByUserId = async (/*...*/) => {
  // ...
}

const create = async (/*...*/) => {
  // ...
}

const updateById = async (/*...*/) => {
  // ...
}

const deleteById = async (/*...*/) => {
  // ...
}
```
