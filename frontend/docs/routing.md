# Routing

We are using [TanStack Router](https://tanstack.com/router/latest) as the router library.  
And with that we are using a file-based routing

Here is the link to the documentation: [TanStack Router Documentation](https://tanstack.com/router/latest/docs/framework/react/overview)

## File Naming Conventions
File-based routing requires that you follow a few simple file naming conventions to ensure that your routes are generated correctly. The concepts these conventions enable are covered in detail in the Route Trees & Nesting guide.

💡 Remember: The file-naming conventions for your project could be affected by what options are configured in your tsr.config.json. By default, the routeFileIgnorePrefix option is set to -, as such files and directories starting with - will not be considered for routing.

- __root.tsx
    - The root route file must be named __root.tsx and must be placed in the root of the configured routesDirectory.
- . Separator
    - Routes can use the . character to denote a nested route. For example, blog.post will be generated as a child of blog.
- $ Token
    - Routes segments with the $ token are parameterized and will extract the value from the URL pathname as a route param.
- _ Prefix
    - Routes segments with the _ prefix are considered layout-routes and will not be used when matching its child routes against the URL pathname.
- _ Suffix
    - Routes segments with the _ suffix exclude the route from being nested under any parent routes.
- (folder) folder name pattern:
    - A folder that matches this pattern is treated as a route group which prevents this folder to be included in the route's URL path.
- index Token
    - Routes segments ending with the index token (but before any file types) will be used to match the parent route when the URL pathname matches the parent route exactly.
- .route.tsx File Type
    - When using directories to organize your routes, the route suffix can be used to create a route file at the directory's path. For example, blog.post.route.tsx or blog/post/route.tsx can be used at the route file for the /blog/post route.
- .lazy.tsx File Type
    - The lazy suffix can be used to code-split components for a route. For example, blog.post.lazy.tsx will be used as the component for the blog.post route.

# Example

Directory Routes
Directory routes are routes that are nested within a directory, which can be useful for organizing routes into logical groups and also cutting down on the filename length for routes that get deeply nested:

| Filename     | Route Path       |
|--------------|------------------|
| __root.tsx   |                  |
| index.tsx    | / (exact)        |
| about.tsx    | /about           |
| posts.tsx    | /posts           |
| posts (dir)  |                  |
| - index.tsx  | /posts (exact)   |
| - $postId.tsx| /posts/$postId   |
| posts_ (dir) |                  |
| - $postId (dir) |               |
| - - edit.tsx | /posts/$postId/edit |
| settings.tsx | /settings        |
| settings (dir) |                |
| - profile.tsx| /settings/profile|
| - notifications.tsx | /settings/notifications |
| _layout.tsx  |                  |
| _layout (dir)|                  |
| - layout-a.tsx | /layout-a      |
| - layout-b.tsx | /layout-b      |
| files (dir)  |                  |
| - $.tsx      | /files/$         |
