# Conventional Commits Extension

This extension helps enforce consistent commit messages by guiding you through writing commits that follow the Conventional Commits specification.

## Installation

To install the extension, open the following link in VS Code and click **Install**:  
[Conventional Commits](vscode:extension/vivaxy.vscode-conventional-commits)

## Getting Familiar with the Extension

When you open the **Source Control** tab, you'll see a new circular commit button:

![Source Control tab](../git/img/source-control.png)  
![New commit button](../git/img/new-commit-button.png)

Since `Gitmojis` are **not allowed** in this project, disable the Gitmoji prompt:

1. Open VS Code settings.
2. Search for **Conventional Commits**.
3. Disable the Gitmoji prompt setting.

![Disable Gitmoji prompt](../git/img/settings-remove-gitmoji.png)

## Using the Conventional Commits Extension

1. Press the circular **commit** button (`O`) in the Source Control tab to start a commit.

   ![Select commit type](../git/img/selecting-type.png)

2. Choose an optional **scope** for the commit.

   ![Select commit scope](../git/img/selecting-scope.png)

   - Options include `None`, `New scope`, and `New scope without saving`.  
     Use **New scope** if you'll reuse the scope often; otherwise, choose **New scope without saving**.

3. Enter a short, **required** commit **message** describing the change.

   ![Commit message description](../git/img/description.png)

4. Optionally, add a detailed **body** to explain the change further.

   ![Commit body message](../git/img/body.png)

5. Finally, add an optional **footer** for notes like `BREAKING CHANGES` or issue references.

   ![Footer message](../git/img/footer.png)
