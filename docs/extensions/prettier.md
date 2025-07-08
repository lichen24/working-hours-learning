# Prettier – Code Formatter Extension

Prettier automatically formats code to ensure a consistent style across the project, saving time and preventing formatting conflicts.

## Installation

To install the extension, open the following link in VS Code and click **Install**:  
[Prettier](vscode:extension/esbenp.prettier-vscode)

## Setup

Set Prettier as the default formatter:

1. Open **Settings** (`Ctrl + ,` or `Cmd + ,` on macOS).
2. Search for `default formatter`.
3. Select **Prettier - Code formatter** from the dropdown.

Enable format on save:

1. In **Settings**, search for `format on save`.
2. Check the box for **Editor: Format On Save**.

With these settings, your code will be automatically formatted using Prettier every time you save a file.

## Format All Files with Prettier

To format all files in the project using Prettier, run the following command:

```bash
npm run prettier
```
