# Frontend style guide

While working on `Project Gate 2.0`, you are **required** to follow this style guide and follow general coding principles. Everything mentioned below has been agreed upon with the team that started the project. This guide is here to make sure the code quality in every file is up to the standards we are looking for in `Project Gate 2.0`

This guide is for a tech stack that uses

- React
- TanStack Router
- ChakraUI

## Table of content

- [Introduction](#Introduction)
- [Format On Save](#format-on-save)
- [Import Organization](#import-organization)
- [Component code formatting](#component-code-formatting)
- [Comments](#commenting)
- [Project Structure](#project-structure)
- [Naming conventions](#naming-conventions)
- [Version control and collaboration](#version-control-and-collaboration)
- [Creating new pages](#creating-new-pages)
  - [Creating new components](#creating-new-components)
  - [Creating new pages under previous ones](#creating-new-pages-under-previous-ones)
- [Exporting components, functions or variables](#exporting-components-functions-or-variables)
- [React component props](#react-component-props)

## Introduction
In this project we use `Biome` to help you follow the style guide, and you are required to install this extension in your VSCode.
Biome is used as the default formatter and linter for this project.

- [Biome](https://marketplace.visualstudio.com/items?itemName=biomejs.biome)
  - Never use @ts-ignore, @ts-expect-error, or any similar comments that disable Biome warnings, those are there for a reason.

Never use @ts-ignore, @ts-expect-error, or any similar comments that disable Biome warnings, those are there for a reason.

To use this extension effectively, you should turn on `format on save` and `organize imports` in VSCode settings.
Guides for those can be found below.

## General

- Fix issues promptly and contact other team members if you are unable to do so yourself.
- Be accountable for mistakes you have made.
- You are **required** to use `Biome` to maintain consistent code formatting.
  - Add format on save guide
- You are **required** to use `Biome` to enforce code quality and consistency.
  - **DO NOT** disable `Biome` in ANY WAY
  - **Biome** errors need to be fixed before you commit anything
Optional extension BetterComments

## Format On Save

This can be setup by settings a default formatter and enabling `format on save`.  
You can search for these options in the settings.

If you need more assistance here is a [better guide](https://www.alphr.com/auto-format-vs-code/).

## Import organization

-This is not required as it does not change anything functionally. It is just for visual clarity.-

- Imports: Organize imports in the following sequence:
  1. Node.js built-in modules
  2. Third-party modules
  3. Internal modules

```typescript
import fs from "fs" // Node.js built-in
import express from "express" // Third-party
import { getUserById } from "./services/userService" // Internal
```

You can enable automatic imports organization in VSCode

You need to open the user preferences JSON.

- Windows / Linux: `Ctrl + Shift + P`
- Mac: `Command + Shift + P`

And search for `Preferences: Open User Settings (JSON)`

You need to put this in you configuration:

```json
"editor.codeActionsOnSave": {
    "source.organizeImports": true,
}
```

## Component code formatting

Biome will handle most of the code formatting for you. Additionally, in components, you should add an empty line between two components if they are at the same level and one of them is longer than one line.

```tsx
<>
  <Flex>
    <Button>Button 1</Button>
    <Button>Button 2</Button>
    <Button>Button 3</Button>
  </Flex>

  <Flex>
    <Box position={"absolute"} bg={"blue"} h={"full"} w={"200px"}>
      Box 1
    </Box>

    <Box position={"absolute"} bg={"red"} h={"full"} w={"200px"}>
      Box 2
    </Box>
  </Flex>
</>
```

## Project Structure

The project will contain the following folder structure

![image](./img/project-directory-structure.png)

## Version control and collaboration

- `GitLab` is used for version control.
  - Make sure you have created a branch for yourself when working on the code.

- Code reviews will be conducted when enough new functions have been accomplished.
  - Ideally made every other week.
  - Code reviews are done by experienced team members decided inside the team or an external experienced person.

- Follow our `conventional commits` guide for proper commit styling.
  - A detailed guide for expected [commits](../../../docs/git/conventional-commits.md)

    ```text
    feat: add user authentication
    fix: correct validation logic for user input
    ```

## Naming conventions

### Folders

- All file names should be written in kebab-case.

### Variables

- Variables and Functions: Use camelCase.

```typescript
const helloWorld = "I am a string"
const testVariable = "This is an example"
```

### Functions

Use arrow functions

```tsx
const foo = () => {}
```

### Parameters

- Use regular parameter syntax.

- **Notice:** Props and function parameters are in logic the same things but have two different meanings
  - Props are React Component function parameters

```tsx
const foo = (name: string, active: boolean): boolean => {
    ...
}

foo("Tauno", true)
```

### React Components

- React components: Use PascalCase and use arrow functions to create the component

```typescript
export const ComponentName = () => {
  return (
    <div>{children}</div>
  )
}
```

- React component props: Define props inside the same component they refer to.

```typescript
interface Props {
    children: ReactNode
}

export const ComponentName = ({ children }: Props) => {
  return (
    <div>{children}</div>
  )
}
```

- If the props are required to be exported elsewhere the name the interface like this:

```typescript
export interface ComponentNameProps {
    children: ReactNode
}

export const ComponentName = ({ children }: ComponentNameProps) => {
  return (
    <div>{children}</div>
  )
}
```

- Do not use React.FC or normal functions.

### Named exports

**Never** export default

```tsx
// Do do this
export const bar = () => {}
```

```tsx
// Do not do this
const foo = () => {}

export default foo
```

## Commenting

Only comment code that is not self-explanatory, and if otherwise not mentioned here.

- Single-line Comments: Use for brief explanations.
- Multi-line Comments: Use for more detailed explanations or complex logic.

## Creating new pages

For new pages, you should create a page route file in the routes' folder.

```typescript
// Example
import { createLazyFileRoute } from "@tanstack/react-router"
import { HomePage } from "../pages/home-page/home-page.tsx"

export const Route = createLazyFileRoute("/")({
  component: HomePage,
})
```

### Creating new pages under previous ones

This is a case where you have a page that has children pages.  
For example a profile could have a settings page under it

```
/profile          -> profile page
/profile/settings -> profile settings page
```

In this case the folder structure would look something like this:

![image](./img/children-pages.png)

## Creating new components

When creating new components, you should think about if that component can be used outside the page.

- Generic component should always be created in `src/components`
  - Generic components are components that can be used in any page, and don't include any page specific information.
- Page specific components are put under that page folders own components' folder: `src/pages/{target page}/components`

## React component props

- Props: This is the naming schema: `ComponentNameProps`
  - Props should always be defined in the same file as the component.

## CSS and ChakraUI styling

Because we are using ChakraUI, there should only be one index.css file in the whole project. This CSS file should only have essential base styling and nothing more.

For more precise styling you need to create Chakra themes that has base styles from the ChakraUI components.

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

- Do not use the `sx` variable that is available in ChakraUI components.

```tsx
// DO THIS
export const ComponentName = () => {
  return (
    <Text width="100px" color="#cfcdcd" textAlign="left">
      Some text inside this component
    </Text>
  )
}
```

```tsx
// NOT THIS
export const ComponentName = () => {
  return (
    <Text
      sx={{
        width: "100px",
        color: "#cfcdcd",
        textAlign: "left",
      }}
    >
      Some text inside this component
    </Text>
  )
}
```
