# Project Gate 2.0 🤯

This is the frontend for the Project Gate 2.0 project.

## Technologies used

- React v18
- TypeScript
- ESLint and Prettier
- ChakraUI
- TanStack Router

## Getting Started 🚀

### 1. Get to know what the technologies are and how to use them.

### 2. Read this README file well.

### 3. Set up your coding environment:

    git clone git@git.dc.turkuamk.fi:cataclysm/pg2.0-frontend.git

    # If that doesn't work, try this:
    git clone https://git.dc.turkuamk.fi/cataclysm/pg2.0-frontend.git

    cd pg2.0-frontend

    npm install

    # Create a .env file with data from example.env
    cp example.env .env

### 4. Running the React app on your machine:

    npm run dev

### (Running ESLint:)

    npm run lint

### (Running Prettier:)

    npm run prettier

## Our Coding Rules 👩‍🏫

### Git

- Do not code in the main or dev branch!
- Make sure you have your own branch and code in there:

  ```
  git checkout -b dev-yourName

  git push -u origin dev-yourName
  ```

- Branches:
  - main
    - It is protected. Only the git owner(s) can merge there. The code in main should always be an error-free code.
  - dev
    - Everyone can merge there
  - Every developer has their own branch

### General

- camelCase variable naming.
- No semicolons.
- Try to avoid files longer than 150 lines.
- Use ChakraUI components. For example:

  ```
  import { Button } from "@chakra-ui/react"

  <Button>Hello Mom</Button>

  # And not like this:
  <button>Hello Mom</button>
  ```

- Do not create .css files. Instead, add your CSS code inside the React code.

- Test page: you can see the firma colors and buttons. (baseurl)/test

## Folder Structure

- src

  - assets

    - all of the images and fonts

  - components (folder)

    - Global components that can be used in multiple pages.
    - Includes navbar and footer.

  - pages (folder)

    - Every page (route in navbar) has its own folder here. Inside that folder is a pageName.tsx file and a components folder. You should slice the code into smaller components for more readable code.

  - routes
    - see docs/routing.md for more info
  - theme (folder)
    - This is our custom ChakraUI theme. We will style the Button, for example, in here.
  - services (folder)

    - All API calls should be done here. Also, the use of dummyData should be moved here at some point.

  - config

    - For example the technologies and project roles are listed in here. So they can be modified easily.

  - utils

    - Utility functions (apuohjelmafunktiot) For example, user authentication.

  - types

    - Add commonly used and long props here to simplify the code.

  - main.tsx
  - index.css (should be avoided to be used)
  - routeTree.gen.ts

## Please make sure this file is up-to-date :)
