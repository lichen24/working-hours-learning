# Theme

## Main Configuration (index.ts)

Combines all theme overrides, including global styles, colors, fonts, radii, and component-specific customizations.

Components:

- Button
- Card
- Heading
- IconButton
- Modal
- Popover

## Global Styles (styles.ts)

Defines the global styles for the application.

- Sets background color to `firma.whiteBg`, text color to `firma.text`, and hides horizontal overflow.

## Button Component (button.ts)

- Rounded corners (`borderRadius: "full"`).
- Primary background color `firma.main`, with white text and a solid border.
- White background with `firma.main` text color.

- **orange** background with white text and border.
- **green** background with white text and border.
- **white** background with `firma.main` text and border.
- **gentleWhite** background with subtle text and border colors.

Each variant has specific background colors, text colors, and border styles with corresponding hover states.

## Card Component (card.ts)

- (`custom.large`) border radius.
- Border color `shade.300`.

## Heading Component (heading.ts)

- Bold (`fontWeight: 700`).

## IconButton Component (iconbutton.ts)

Similar to the Button component with rounded corners and primary background color.

- **orange** background with white text and border.
- **green** background with white text and border.
- **white** background with `firma.main` text and border.

## Modal Component (modal.ts)

- Custom large border radius for dialogs.
- Custom styles for header, dialog container, close button, body, and footer.
- Different sizes for dialogs: 4xl, 5xl, 6xl, full, maxWidth, each with specific style adjustments.

## Popover Component (popover.ts)

- Custom large border radius for popover content.

## Colors (colors.ts)

Defines the color palette for the application.

- **primary**: Main color scheme.
- **shade**: Shades of gray.
- **danger**: Red color scheme for error states.
- **firma**: Custom colors specific to the project, including:
  - `firma.main`: Primary project color.
  - `firma.orange`: Secondary accent color.
  - `firma.green`: Success color.
  - `firma.red`: Error color.
  - `firma.footer`: Background color for the footer.
  - `firma.text`: Default text color.

Note: Not all colors can be used everywhere. For instance, some colors may not be suitable for properties like boxShadow. Ensure to use appropriate colors for each CSS property to maintain design consistency and readability.

### When to Use Colors

- **Primary** for primary actions and highlights.
- **Shade** for borders, backgrounds, and less prominent elements.
- **Danger** for error messages and critical actions.
- **Firma Colors**:
  - `main` for primary branding,
  - `orange` for accents,
  - `green` for success messages,
  - `red` for errors,
  - `footer` for the footer background,
  - `text` for general text.

## Fonts (fonts.ts)

Sets up typography styles.

- **body, heading**: Poppins.
- **mono**: Menlo.

## Radii (radii.ts)

Configures custom border radii.

Custom Radii:

- **large** for buttons and cards to give a rounded appearance.
- **larger** for modals and popovers to make them visually distinct.
