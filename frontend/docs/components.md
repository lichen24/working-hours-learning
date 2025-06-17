## Components

### Footer

- Logo and Description: Provides a brief description of the application.
- Sitemap Links: Links to various sections of the site.
- Contact Information: Phone number, email, and address.
- External Links: Links to theFIRMA and Turku University of Applied Sciences.

Example:

```jsx
import Footer from "../components/Footer"

function App() {
  return (
    <div>
      {/* Other components */}
      <Footer />
    </div>
  )
}

export default App
```

### HeroImage

The HeroImage component renders a full-width image that covers the available space. It is used for displaying large, prominent images at the top of a page.

Various pages that requires a hero image, such as the homepage or project details page.

Example:

```jsx
import HeroImage from "../components/HeroImage"

function HomePage() {
  return (
    <div>
      <HeroImage img="path/to/hero-image.jpg" />
      {/* Other components */}
    </div>
  )
}

export default HomePage
```

Guiding Picture:

- [HeroImage](./guidepics/HeroImage.png)

### IconBox

The IconBox component is a styled container for displaying icons. It provides a background, border, and centers the icon within the box.

Components that need to display icons, such as buttons or navigation items.

Example:

```jsx
import { FaSearch } from "react-icons/fa"
import IconBox from "../components/IconBox"

function SearchBar() {
  return (
    <div>
      <IconBox icon={<FaSearch />} />
      {/* Other components */}
    </div>
  )
}

export default SearchBar
```

Guiding Picture:

- [IconBox](./guidepics/IconBox.png)

### PageContainer

The PageContainer component is used to wrap the content of a page. It adjusts margins based on screen size to center the content, ensuring a consistent layout and spacing across all pages.

Use PageContainer as the outermost element on every page.
The inner element should have a width of 80% (except in certain cases, such as on small screens), if the designs allow it. This ensures uniformity across the pages.

Example 1:

```jsx
import PageContainer from "../components/PageContainer"

function AboutPage() {
  return (
    <PageContainer>
      <h1>About Us</h1>
      <p>Information about our company.</p>
      {/* Other content */}
    </PageContainer>
  )
}

export default AboutPage
```

Example 2:

```jsx
import React from "react"
import PageContainer from "../components/PageContainer"
import { Box } from "@chakra-ui/react"

const ExamplePage = () => {
  return (
    <PageContainer>
      <Box width={{ base: "100%", md: "80%" }}>
        {/* Your content goes here */}
      </Box>
    </PageContainer>
  )
}

export default ExamplePage
```

Using PageContainer in this manner ensures that the pages have a consistent layout and appearance.

### Tag

The Tag component displays a tag with customizable text and styling based on its category.

- The text to display inside the tag.
- The category of the tag for styling purposes.

Pages and components that display project information, such as project status or roles.

Example:

```jsx
import Tag from "../components/Tag"

function ProjectDetails() {
  return (
    <div>
      <Tag text="Ongoing" category="projectStatus" />
      {/* Other content */}
    </div>
  )
}

export default ProjectDetails
```

Guiding Picture:

- [Tag](./guidepics/Tag.png)

### Navbar

- Logo: Displays the application logo.
- NavbarRoutes: Contains the navigation links.
- User Menu: Provides options to view the user profile and logout.
- Hamburger Menu: A responsive menu that appears on smaller screens.

All main pages of the application to facilitate navigation.

Example:

```jsx
import Navbar from "../components/Navbar"

function App() {
  return (
    <div>
      <Navbar />
      {/* Other components */}
    </div>
  )
}

export default App
```

### NavbarRoutes

- creates navigation links with active states
- highlights the current active route
- provides links to various sections:
  - Projects
  - Working Hours
  - Playbooks
  - Social & Events
  - Staff

Example:

```jsx
import NavbarRoutes from "./NavbarRoutes"

function Navbar() {
  return (
    <nav>
      <NavbarRoutes />
      {/* Other navbar elements */}
    </nav>
  )
}

export default Navbar
```
