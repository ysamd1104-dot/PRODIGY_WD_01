# Interactive Navigation Menu

A modern, interactive navigation menu that responds to scroll events and user interactions. This project demonstrates HTML, CSS, and JavaScript working together to create a dynamic user experience.

## Features

### 1. **Fixed Position Navigation**

- The menu stays at the top of the page while scrolling
- Always accessible to users throughout their browsing experience

### 2. **Scroll-Triggered Styling**

- Background color changes from white to a purple gradient when the page is scrolled
- Menu item text color changes to white when scrolled
- Smooth transitions between states

### 3. **Hover Effects**

- Menu items change background color when hovered over
- Hover effect includes a subtle lift animation (translateY)
- Shadow effects enhance the interactive feel
- Different hover states for scrolled vs non-scrolled navbar

### 4. **Active Link Indicator**

- Current section is highlighted in the menu
- Active link shows a colored bottom border
- Updates automatically based on scroll position

### 5. **Smooth Scrolling**

- Clicking menu links smoothly scrolls to the corresponding section
- Prevents default link behavior for better UX

### 6. **Responsive Design**

- Works on desktop, tablet, and mobile devices
- Menu adjusts spacing and font sizes for smaller screens

## File Structure

```
├── index.html      # Main HTML file with page structure and content
├── styles.css      # CSS styling for the navbar and page sections
└── script.js       # JavaScript for interactivity and scroll detection
```

## How It Works

### HTML (index.html)

- Defines a fixed navigation bar with a logo and menu items
- Creates multiple content sections for demonstration
- Includes links to CSS and JavaScript files

### CSS (styles.css)

- **Navbar Styling**: Base styles for the navigation bar with light background
- **Scroll State**: `.navbar.scrolled` class applies gradient background and changes text color
- **Hover Effects**: `.nav-link:hover` adds background color, shadow, and animation
- **Active State**: `.nav-link.active` shows the current page section
- **Responsive**: Media queries adjust layout for different screen sizes
- **Color Scheme**: Uses purple/blue gradient (#667eea to #764ba2)

### JavaScript (script.js)

- **Scroll Listener**: Detects scroll position and adds/removes the 'scrolled' class
- **Hover Handlers**: Manages mouse enter/leave events on menu items
- **Smooth Scrolling**: Implements smooth navigation to sections
- **Active Link Update**: Updates active link based on current scroll position
- **Page Load Animation**: Navbar slides down when page loads

## Key CSS Classes

| Class              | Purpose                                      |
| ------------------ | -------------------------------------------- |
| `.navbar`          | Base navigation bar styling                  |
| `.navbar.scrolled` | Applied when page is scrolled more than 50px |
| `.nav-link`        | Individual menu item link                    |
| `.nav-link:hover`  | Hover state with color and animation changes |
| `.nav-link.active` | Currently active section link                |
| `.section`         | Content area styling                         |

## Customization

### Change Colors

Edit the gradient colors in `styles.css`:

```css
.navbar.scrolled {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Adjust Scroll Trigger

Change the scroll threshold in `script.js`:

```javascript
if (scrollPosition > 50) {  // Change 50 to desired pixel amount
```

### Modify Menu Items

Add or remove items in `index.html`:

```html
<li class="nav-item">
  <a href="#section-name" class="nav-link">Section Name</a>
</li>
```

### Change Hover Effects

Modify the `.nav-link:hover` styles in `styles.css` for different effects

## Browser Compatibility

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## How to Use

1. Open `index.html` in your web browser
2. Scroll down the page to see the navbar change color
3. Hover over menu items to see the interactive effects
4. Click menu items to smoothly scroll to different sections
5. Notice the active link indicator as you scroll through content

## Interactive Elements

### On Scroll (>50px):

- ✓ Navigation bar background changes to gradient
- ✓ Menu text color changes to white
- ✓ Box shadow becomes more pronounced
- ✓ Hover effects change to match scrolled state

### On Hover:

- ✓ Menu item background color changes
- ✓ Text remains visible with contrast
- ✓ Subtle upward animation (hover effect)
- ✓ Shadow effect appears beneath the item

### On Click:

- ✓ Target section is highlighted
- ✓ Page smoothly scrolls to selected section
- ✓ Menu item is marked as active

## Technical Details

- **Display**: Flexbox for menu layout
- **Positioning**: Fixed positioning for navbar
- **Animations**: CSS transitions for smooth effects
- **Events**: Scroll, mouseenter, mouseleave, click
- **Performance**: Debounced scroll events for better performance

Enjoy your interactive navigation menu!
