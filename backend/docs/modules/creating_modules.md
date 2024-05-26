# Creating Modules

The backend is organized into different modules, each containing a feature and its possible sub-modules. Example:

src/modules/users/

- user.controller.ts
- user.routes.ts
- user.service.ts
- user.validation.ts    // If required for validating requests

If you want to create modules, you can use the examples modules as an example.

See example folder [here](../src/modules/examples/)

**Remember to register the route in index.ts file**
