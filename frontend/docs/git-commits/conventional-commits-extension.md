# Conventional commits extension

## Install

First start by navigating to the extensions tab in your `VSCode` and search for `conventional commits`, install the extension.

![Installing the extension](./img/install-extention.png)

## Getting familiar with the extension

This extension won't seemingly change anything. But once you navigate to the `source control` tab

![Source control tab](./img/source-control.png)

You may notice the addition of a circular button.

![New commit button](./img/new-commit-button.png)

Since `Gitmojis` are **forbidden** in this project, it would be wise to disable the prompt for them from the settings. Navigate to your `VSCode` settings, search for `conventional commits` and disable the prompt for the `Gitmojis`.

![Disable gitmoji prompt](./img/settings-remove-gitmoji.png)

## Use of `Conventional Commits` guide

1. Pressing `O`, you will be prompted to select the type of commit you will be making

   ![Select commit type](./img/selecting-type.png)

2. After selecting the commit type, you are able to select the optional scope

   ![Select commit scope](./img/selecting-scope.png)

   - The base options are `None`, `New scope`, `New scope without saving`. Selecting `New scope` is recommended for scopes that you will make commits to regularly. Otherwise select `New scope without saving`.

3. After the scope you are prompted to write a **required** short commit message to describe the changes.

   ![Commit message description](./img/description.png)

4. Then you are prompted to enter the optional body, which should contain a more descriptive text about your changes.

   ![Commit body message](./img/body.png)

5. Footer should contain any information about `Breaking changes`

   ![Footer message](./img/footer.png)
