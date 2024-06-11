# Guide to making Git commits according to rules

Please use the following guide for your Git commits. Following this guide will make the content of commits easier to understand for everyone. This can be made slightly easier by downloading `Conventional Commits` extension for VSCode. This extension will add a (`O`) button next to the normal commit button. This app has Gitmojis automatically enabled, prompts for these should be disabled in the extension settings.

Make commits every time a part of your route works. If you make a big commit it makes reviewing the code more difficult and you cannot really specify the type and scope of what you were doing.

`main` branch is protected, so only owners can merge there. Everyone else should merge their branch with working code to the `dev` branch. Ideally you should not merge broken code anywhere.

### **NO EMOJIS WILL BE USED IN THE COMMIT MESSAGES**

### Use of `Conventional Commits` guide

- Pressing `O`, you will be prompted to select the type of commit you will be making.
- After which you are able to select the scope. The options are `None`, `New scope`, `New scope without saving`. Selecting `New scope` is recommended for scopes that you will make commits to regularly. Otherwise select `New scope without saving`.
- Then you are prompted to write a short commit message to describe the changes.
- After commit message you can write the body, which can contain more text about what has been changed.
- Footer should contain any information about `Breaking changes`

### Default

<pre>
<b><a href="#types">&lt;type&gt;</a></b></font>(<b><a href="#scopes">&lt;optional scope&gt;</a></b>): <b><a href="#description">&lt;description&gt;</a></b>
<sub>empty separator line</sub>
<b><a href="#body">&lt;optional body&gt;</a></b>
<sub>empty separator line</sub>
<b><a href="#footer">&lt;optional footer&gt;</a></b>
</pre>

## Commit types

- Changes related to API
  - `feat`: You have added or removed a new feature
  - `fix`: You have fixed a bug
- Changes related to code cleanness
  - `refactor`: You have rewritten or restructured your code, but API behavior has not changed
    - `perf`: This is a special `refactor` commit which improves performance
  - `style`: You have changed the code functions. (White-space changes, formatting, missing semi-colons, etc)
- Other types of commits
  - `docs`: You have added new documentation or changed old
  - `test`: You have added missing tests or corrected existing ones
  - `build`: You commit affects build components, like build tool, dependencies, project version, etc
  - `ops`: Your commit affects operational components, like infrastructure, backup, recovery, etc
  - `chore`, `misc`: Miscellaneous commits, like modifying `.gitignore`

## Scopes

The `scope` identifier provides additional information.

- This is an **optional** part of the format, but very highly recommended
- Only use routes as an identifier, like `application`, `profile`

## Breaking changes indicator

Breaking changes should be indicated by an `!` before the `:` in the subject line e.g. `feat(api)!: remove status endpoint`

- Is an **optional** part of the format

## Description

`description` contains a concise description of the change.

- This is **MANDATORY**
- Use "change", not "changed" or changes"
  - Think `This commit will...` or `This commit should`
  - Do **not** write this part in the commit though
- Don't capitalize the first letter
- There should be no (`.`) at the end

## Body

`body` should include why this change was made

- This is **optional**
- Use change instead of "changed" or "changes"

## Footer

`footer` should contain information about **Breaking Changes**

- This is **optional**
- **Breaking Changes** should start with the word `BREAKING CHANGES:` followed by space or two newlines. The rest of the message is then used for explaining the changes

## References

This is easier to read:  
<https://gist.github.com/qoomon/5dfcdf8eec66a051ecd85625518cfd13#scopes>

This site contains more information about conventional commits:  
<https://www.conventionalcommits.org/en/v1.0.0/>

### Examples

Bad examples:  
![Bad example 1](../img/bad_1.png)  
![Bad example 2](../img/bad_2.png)

Good examples:  
![Good example 1](../img/good_1.png)  
![Good example 2](../img/good_2.png)

- ```
  feat: add email notifications on new direct messages
  ```

- ```
  feat(profile): add the amazing button
  ```

- ```
  feat!: remove ticket list endpoint

  BREAKING CHANGES: ticket endpoints no longer supports list all entities.
  ```

- ```
  fix(api): handle empty message in request body
  ```

- ```
  fix(api): fix wrong calculation of request body checksum
  ```

- ```
  fix: add missing parameter to service call

  The error occurred because of <reasons>.
  ```

- ```
  perf: decrease memory footprint for determine unique visitors by using HyperLogLog
  ```

- ```
  build: update dependencies
  ```

- ```
  build(release): `bump version to 1.0.0
  ```

- ```
  refactor: implement fibonacci number calculation as recursion
  ```

- ```
  style: remove empty line
  ```
