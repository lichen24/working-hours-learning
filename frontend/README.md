# Project Gate 2.0

Welcome to the frontend for the Project Gate 2.0 project!

## Technologies used

- [React v18](https://18.react.dev/)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [ESLint](https://eslint.org)
- [Prettier](https://prettier.io/)
- [ChakraUI](https://v2.chakra-ui.com/)
- [TanStack Router](https://tanstack.com/router/latest)

## Getting Started

First off be sure to read the style guide and git commits documentation:

- [Style guide](./docs/style-guide/style-guide.md)
- [Git commit documentation](./docs/git-commits/conventional-git-commits.md)

Also be sure to familiarize yourself with the technologies used and how to use them.

To get started with the project, follow these steps:

1. Familiarize yourself with the technologies used and how to use them.
2. Read this README file thoroughly.
3. Set up your coding environment by cloning the repository and installing dependencies:

```bash
git clone git@git.dc.turkuamk.fi:cataclysm/pg2.0-frontend.git

# If that doesn't work, try this:
git clone https://git.dc.turkuamk.fi/cataclysm/pg2.0-frontend.git

cd pg2.0-frontend

npm install
```

Create a file called .env in the root of your project with the following content: 

```bash
VITE_SERVER_BASE_URL=http://localhost:3001
```

Run the React app on your machine:

```bash
npm run dev
```

### Running ESLint

To run ESLint, you have two options:

1. (Recommended) Install the ESLint extension on VSCode and follow the recommended settings.
2. Run the following command:

```bash
npm run lint
```

### Running Prettier

To run Prettier, you have two options:

1. (Recommended) Install the Prettier extension on VS Code and configure it to format the code on save. Here is a guide on how to do it. [How to Use Prettier in Visual Studio Code](https://www.freecodecamp.org/news/how-to-use-prettier-in-visual-studio-code/)
2. Run the following command:

```bash
npm run prettier
```

## Our Coding Rules

### Git

- Do not code in the `main` or `dev` branch!
- Make sure you have your own branch and code in there:

```bash
git checkout -b dev-yourName

git push -u origin dev-yourName
```

Branches:

- `main` is protected. Only the git owner(s) can merge there. The code in `main` should always be error-free.
- Everyone can merge in `dev`.
- Every developer has their own branch.

### General

- Use camelCase for variable naming.
- No semicolons.
- Try to keep files shorter than 200 lines.
- Do not create separate .css files. Instead, add your CSS code inside the React components.
- Test page: You can see the firma colors and buttons at (baseurl)/test.
- Utilize [ChakraUI Components](https://v2.chakra-ui.com/docs/components).

Example:

```jsx
import { Button, Flex } from '@chakra-ui/react'

return (
  <Flex h="100vh" w="full">
    <Button>Make Mommy Proud!</Button>
  </Flex>
)
```

## Folder Structure

The folder structure of the project is as follows:

```
src
├── assets: All images and fonts
├── components: Global components for multiple pages (e.g., navbar, footer)
├── pages: Each route has its own folder with a pageName.tsx file and components folder
├── routes: Routing configuration, see docs/routing.md
├── theme: Custom ChakraUI theme, see docs/theme.md
├── services: All API calls, see docs/api.md
├── config: Configurations for technologies and project roles
├── utils: Utility functions (e.g., user authentication)
├── types: Commonly used types and interfaces
├── main.tsx: Application entry point
├── index.css: Global styles (use sparingly)
└── routeTree.gen.ts: Generated routing structure
```

## Contribution Guidelines

- Ensure your code is well-documented.
- Follow the coding rules mentioned above.
- Submit pull requests for review before merging.
- Write meaningful commit messages.
- Update this README file if you make changes to the project structure or setup.

## Troubleshooting

If you encounter any issues, try the following steps:

1. Ensure all dependencies are installed by running `npm install`.
2. Check for any linting errors with `npm run lint`.
3. Review the console for any error messages and search for solutions online.
4. If issues persist, consult the project maintainers.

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

**Guiding Pictures:**

- [Tag](./docs/guide-pictures/img/Tag.png)
- [IconBox](./docs/guide-pictures/img/IconBox.png)
- [HeroImage](./docs/guide-pictures/img/HeroImage.png)

## Additional Documentation

- [Architecture](./docs/architecture.md)
- [Structure](./docs/structure.md)
- [Components](./docs/components.md)
- [Routing](./docs/routing.md)
- [Theme](./docs/theme.md)

## Please ensure this file is up-to-date
