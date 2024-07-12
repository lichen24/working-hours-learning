# **Welcome to Cataclysm!**

This is the backend repository for Project Gate 2.0. Here you can find our documentation regarding coding the backend.

Anyone working on this project is **required** to get familiar with all of these documents and follow the rules that have been set up. These have been set up to make sure Project Gate 2.0 codebase stays consistent throughout the project.

## Intro

`Project Gate 2.0` was started due to current `Project Gate` version not being up to standards. One of the biggest factor in us being unable to update the current `Project Gate` is its non-existent documentation. The other being technologies that were used to create the current version are outdated. and would take more work than creating a whole new project. In addition, the original version of `Project Gate` is not very user friendly. Some functions on the site don't work as they should and some do not work at all. The new version aims to improve the whole concept of `Project Gate`. Currently the project related documents and functions are in a few different places, like `itsLearning` and `Teams`. The customers (theFIRMA: teachers, CEO, VCEO and HoO) would like most of these to be a part of `Project Gate`.

For `Project Gate 2.0` weekly hours will be moved from Excel and assessments from Microsoft Forms to be an integrated part of `Project Gate`. The overall design will be improved and brought up to date. The basic functionalities of the site are going to be made to function properly and the documentation will be kept up to date.

All of these will improve the life quality of everyone using `Project Gate`, biggest improvements will be for the customers.

You can find the project scope plan [here](./docs/project_scope_plan.md)

## About using GitLab

The `main` branch of `GitLab` is protected and only `owners` can merge into there, others need to create `merge requests`. **Only fully functional and code reviewed** code will be merged into `main`. The main branches to use for development are `dev` and your own `firstname-dev` branch.

**If you do not follow our commit guide, your changes will not be accepted into the main branch.** So make sure you get familiar with the concept of `conventional commits`.

## Table of content

All the documentation folder which contains all of the files below can be found [here](./docs/)

1. [**Getting started**](./docs/getting_started/getting_started.md#getting-started)

   - [Technologies](./docs/getting_started/getting_started.md#technologies-used-external-links)
   - [Technical details](./docs/getting_started/getting_started.md#technical-details)
   - [Setting up](./docs/getting_started/getting_started.md#setting-up-the-backend)
   - [Npm commands](./docs/getting_started/getting_started.md#npm-commands)
   - [Database commands](./docs/getting_started/getting_started.md#database-commands)
   - [Seeding](./docs/getting_started/getting_started.md#seeding)
     - [General](./docs/getting_started/seeding.md#general)
     - [Data file](./docs/getting_started/seeding.md#data-file)
     - [Seed file](./docs/getting_started/seeding.md#seed-file)
     - [Loop examples](./docs/getting_started/seeding.md#for-const-example)

2. [**Git commit documentation**](./docs/git_commits/conventional_git_commits.md#conventional-git-commits)

   - [Conventional commits extension](./docs/git_commits/conventional_commits_extension.md#conventional-commits-extension)
     - [Install](./docs/git_commits/conventional_commits_extension.md#install)
     - [Getting familiar](./docs/git_commits/conventional_commits_extension.md#getting-familiar-with-the-extension)
     - [Use of the extension](./docs/git_commits/conventional_commits_extension.md#use-of-conventional-commits-guide)
   - [Default commit message](./docs/git_commits/conventional_git_commits.md#default-commit-message)
   - [Commit types](./docs/git_commits/conventional_git_commits.md#commit-types)
   - [Scopes](./docs/git_commits/conventional_git_commits.md#scopes)
   - [Breaking changes](./docs/git_commits/conventional_git_commits.md#breaking-changes-indicator)
   - [Description](./docs/git_commits/conventional_git_commits.md#description)
   - [Body](./docs/git_commits/conventional_git_commits.md#body)
   - [Footer](./docs/git_commits/conventional_git_commits.md#footer)
   - [References](./docs/git_commits/conventional_git_commits.md#references)
   - [Examples](./docs/git_commits/conventional_git_commits.md#examples)

3. [**Style guide**](./docs/getting_started/style_guide.md#backend-style-guide)

   - [General](./docs/getting_started/style_guide.md#general)
   - [Naming conventions](./docs/getting_started/style_guide.md#naming-conventions)
   - [Commenting](./docs/getting_started/style_guide.md#commenting)
   - [Importing](./docs/getting_started/style_guide.md#import-organization-not-necessary)
   - [Named exports](./docs/getting_started/style_guide.md#named-exports)
   - [Functions](./docs/getting_started/style_guide.md#functions)
   - [Error handling](./docs/getting_started/style_guide.md#error-handling)
     - [Example](./docs/getting_started/style_guide.md#example-of-use)
   - [Route testing](./docs/getting_started/style_guide.md#route-testing-and-validation)
   - [Version control](./docs/getting_started/style_guide.md#version-control-and-collaboration)
   - [Schema guide](./docs/getting_started/style_guide.md#schema-guide)
     - [Prisma schema](./docs/getting_started/style_guide.md#prisma-schema)
     - [Prisma migrations](./docs/getting_started/style_guide.md#prisma-migrations)

4. [**Creating modules guide**](./docs/creating_modules/creating_modules.md#creating-modules)

   - [Folder structure](./docs/creating_modules/creating_modules.md#folder-structure)
   - [Creating routes](./docs/creating_modules/creating_modules.md#creating-backend-routes)
     - [Controller](./docs/creating_modules/routes_info/controller.md)
     - [Routes](./docs/creating_modules/routes_info/routes.md)
     - [Service](./docs/creating_modules/routes_info/service.md)
     - [Validator](./docs/creating_modules/routes_info/validator.md)
     - [Utils](./docs/creating_modules/routes_info/utils.md)
   - [File structure](./docs/creating_modules/creating_modules.md#route-structure-in-files)
     - [Example](./docs/creating_modules/creating_modules.md#example)
   - [Documentation files](./docs/creating_modules/module_documentation_guide.md#documentation-file-structure)
     - [Template](./docs/creating_modules/module_doc_template.md)

5. **Miscellaneous**

   - [Authentication](./docs/authentication.md)
   - [Credentials](./docs/credentials.md)
   - [Middleware](./docs/middleware.md)

## **Good luck!**
