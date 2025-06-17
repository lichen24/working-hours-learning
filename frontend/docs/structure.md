# Project Folder Structure

## Overview

Project Gate 2.0 utilizes a structured directory layout to maintain clarity and organization across its frontend application. This document outlines the key directories and their purposes.

### src

The `src` directory contains all source code for the frontend application.

#### assets

- Stores images and fonts used throughout the application.

#### components

- Houses reusable components that are used across multiple pages.
- Includes components like navbar, footer, hero image, icon box, page container, and tag.

#### pages

- Each page or route in the application has its own folder under `pages`.
- Each folder contains a `pageName.tsx` file and a `components` folder for page-specific components. Code should be divided into smaller components for better readability.

#### routes

- Houses routing configuration for the application.
- Routing information is maintained in the `routes` directory.

#### theme

- Contains the custom ChakraUI theme for consistent styling across the application.
- Defines styles, including customized components like buttons, cards, headings, icon buttons, modals, and popovers.
- Foundations like colors, fonts, radii, and global styles are also defined here.

#### services

- Manages all API calls and handles data-fetching operations.
- Dummy data used for development is also placed here.

#### config

- Stores configuration files related to project technologies and roles.
- Provides easy modification of project-specific settings and configurations.

#### utils

- Contains utility functions used across the application.
- Includes functions like user authentication utilities.

#### types

- Centralizes commonly used types and interfaces to enhance code readability and maintainability.

#### main.tsx

- Entry point of the application.
- Initializes the main React application.

#### index.css

- Contains global styles; usage should be avoided.
- Prefer styling within component files using styled components or ChakraUI.

#### routeTree.gen.ts

- Generated file that represents the application's routing structure.
