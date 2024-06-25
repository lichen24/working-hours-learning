# Project Gate 2.0 🤯

Welcome to the frontend for the Project Gate 2.0 project!

## Technologies used

- <a href="https://legacy.reactjs.org/">React v18</a>
- <a href="https://www.typescriptlang.org/docs/">TypeScript</a>
- <a href="https://eslint.org">ESLint</a>
- <a href="https://prettier.io/">Prettier</a>
- <a href="https://v2.chakra-ui.com/">ChakraUI</a>
- <a href="https://tanstack.com/router/latest">TanStack Router</a>

## Getting Started 🚀

To get started with the project, follow these steps:

1. Familiarize yourself with the technologies used and how to use them.

2. Read this README file thoroughly.

3. Set up your coding environment by cloning the repository and installing dependencies:

   ```bash
   git clone git@git.dc.turkuamk.fi:cataclysm/pg2.0-frontend.git
   ```

   **If that doesn't work, try this:**

   ```bash
   git clone https://git.dc.turkuamk.fi/cataclysm/pg2.0-frontend.git pg2.0-frontend
   ```

4. Change the current working directory to the frontend directory:

   ```bash
   cd pg2.0-frontend
   ```

5. Create a .env file with data from example.env

   ```bash
   cp example.env .env
   ```

6. Clone the backend and run it.
   How to:

- [Mac OS/(Linux)](/docs/backendMac.md)
- Windows TODO

5. Run the React app on your machine:

   ```bash
   npm run dev
   ```

### Running ESLint (Required)

To run ESLint

> Install the ESLint extension on VS Code and follow the recommended settings.

### Running Prettier (Required)

To run Prettier

> Install the Prettier extension on VS Code and configure it to format the code on save.  
> [Here is a guide on how to do it](https://www.freecodecamp.org/news/how-to-use-prettier-in-visual-studio-code/).

## Our Coding Rules

### Git

- Do not code in the main or dev branch!

- Make sure you have your own branch and code in there:

```bash
git checkout -b dev-yourName

git push -u origin dev-yourName
```

- Branches:

  - main: It is protected. Only the git owner(s) can merge there. The code in main should always be error-free.

  - dev: Everyone can merge there.
  - Every developer has their own branch.

### General

- Use camelCase for variable naming.

- No semicolons;

- Try to keep files shorter than 200 lines.

- Utilize <a href="https://v2.chakra-ui.com/docs/components">ChakraUI components.</a> For example:

```jsx
import { Button } from "@chakra-ui/react"

return (
  <Flex h="100vh" w="full">
    <Button>Make Mommy Proud!</Button>
  </Flex>
)

// And not like this:
return (
  <div height="100vh" width="100%">
    <button>Make Mommy Sad :(</button>
  </div>
)
```

- No not create separate .css files. Instead, add your CSS code inside the React components.

- Test page: You can see the firma colors and buttons at `(baseurl)/test`.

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

  - `/types` Commonly used and lengthy props can be defined here to simplify the code.

  - `main.tsx`
  - `index.css` (should be avoided)

## Please ensure this file is up-to-date 😎 🎸 🤘
