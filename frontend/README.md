# Project Gate 2.0 🤯

Welcome to the frontend for the Project Gate 2.0 project!

## Technologies used

- <a href="https://18.react.dev/">React v18</a>
- <a href="https://www.typescriptlang.org/docs/">TypeScript</a>
- <a href="https://eslint.org">ESLint</a>
- <a href="https://prettier.io/">Prettier</a>
- <a href="https://v2.chakra-ui.com/">ChakraUI</a>
- <a href="https://tanstack.com/router/latest">TanStack Router</a>

## Getting Started 🚀

First off be sure to read the style guide and git commits documentation:

- [Style guide](./docs/style-guide/style-guide.md)
- [Git commit documentation](./docs/git-commits/conventional-git-commits.md)

Also be sure to familiarize yourself with the technologies used and how to use them.

To get the project up and running, follow these steps:

1. Set up your coding environment by cloning the repository and installing dependencies:

   ```bash
   git clone git@git.dc.turkuamk.fi:cataclysm/pg2.0-frontend.git
   ```

   **If that doesn't work, try this:**

   ```bash
   git clone https://git.dc.turkuamk.fi/cataclysm/pg2.0-frontend.git pg2.0-frontend
   ```

2. Change the current working directory to the frontend directory:

   ```bash
   cd pg2.0-frontend
   ```

3. Create a .env file with data from example.env

   ```bash
   cp example.env .env
   ```

4. Clone the backend and run it.

   - TBD: Waiting on Backend documentation to be ready.

5. Run the React app on your machine:

   ```bash
   npm run dev
   ```

## Folder Structure

- `/src`
  - `/assets` Contains all images and fonts.
  - `/components` Global components that can be used in multiple pages. Includes navbar and footer.
  - `/pages` Each page (route in navbar) has its own folder here. Inside that folder, you'll find a `pageName.tsx` file and a `/components` folder. Split your code into smaller components for better readability.
  - `/routes` Read [docs/routing.md](/docs/routing.md) for more information.
  - `/theme` Custom ChakraUI theme. Styles for components like Button can be found here.
  - `/services` All API calls should be made here. Consider moving the use of dummyData to this folder as well.
  - `/config` Contains project-specific configurations, such as technologies and project roles.
  - `/utils` Utility functions, such as user authentication.
  - `/types` Commonly used, and lengthy props can be defined here to simplify the code.
  - `main.tsx`
  - `index.css` (should be avoided)

## Table of content

Below you can find documentation as important as this README.md.
**READ** the documentation carefully and be sure to ask any questions if they arise.

[**Git commit documentation**](./docs/git-commits/conventional-git-commits.md)

- [The documentation](./docs/git-commits/conventional-git-commits.md)
- [Conventional commits extension](./docs/git-commits/conventional-commits-extension.md#conventional-commits-extension)
  - [Install](./docs/git-commits/conventional-commits-extension.md#install)
  - [Getting familiar](./docs/git-commits/conventional-commits-extension.md#getting-familiar-with-the-extension)
  - [Use of the extension](./docs/git-commits/conventional-commits-extension.md#use-of-conventional-commits-guide)

[**Style guide**](./docs/style-guide/style-guide.md)

- [Naming](./docs/style-guide/style-guide.md#naming-conventions)
- [Commenting](./docs/style-guide/style-guide.md#commenting)
- [Importing](./docs/style-guide/style-guide.md#import-organization-not-necessary)
- [Error handling](./docs/style-guide/style-guide.md#error-handling)
- [Route testing](./docs/style-guide/style-guide.md#route-testing-and-validation)
- [Version control](./docs/style-guide/style-guide.md#version-control-and-collaboration)
- [Best practices](./docs/style-guide/style-guide.md#best-practices)
- [Schema guide](./docs/style-guide/style-guide.md#schema-guide)

## **Good luck!**
