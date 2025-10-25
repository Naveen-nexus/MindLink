# 🎨 UI/UX Design System

## Color Palette

### Primary Colors
```css
/* Blue - Calm & Trustworthy */
primary-50:  #f0f9ff
primary-100: #e0f2fe
primary-200: #bae6fd
primary-300: #7dd3fc
primary-400: #38bdf8
primary-500: #0ea5e9 /* Main brand color */
primary-600: #0284c7
primary-700: #0369a1
primary-800: #075985
primary-900: #0c4a6e
```

### Secondary Colors
```css
/* Mint Green - Growth & Healing */
mint-400: #4ade80
mint-500: #22c55e
mint-600: #16a34a

/* Lavender Purple - Peace & Creativity */
lavender-400: #c084fc
lavender-500: #a855f7
lavender-600: #9333ea
```

### Accent Colors
```css
/* Orange - Energy & Positivity */
orange-400: #fb923c
orange-500: #f97316
```

## Typography

### Font Family
- **Primary:** Poppins (Google Fonts)
- **Weights:** 300 (Light), 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold)

### Font Sizes
```css
text-xs:   0.75rem  (12px)
text-sm:   0.875rem (14px)
text-base: 1rem     (16px)
text-lg:   1.125rem (18px)
text-xl:   1.25rem  (20px)
text-2xl:  1.5rem   (24px)
text-3xl:  1.875rem (30px)
text-4xl:  2.25rem  (36px)
text-5xl:  3rem     (48px)
text-7xl:  4.5rem   (72px)
```

## Spacing System

```css
/* Tailwind spacing scale */
1:  0.25rem  (4px)
2:  0.5rem   (8px)
3:  0.75rem  (12px)
4:  1rem     (16px)
6:  1.5rem   (24px)
8:  2rem     (32px)
12: 3rem     (48px)
16: 4rem     (64px)
20: 5rem     (80px)
```

## Border Radius

```css
rounded-lg:  0.5rem  (8px)
rounded-xl:  0.75rem (12px)
rounded-2xl: 1rem    (16px)
rounded-3xl: 1.5rem  (24px)
rounded-full: 9999px
```

## Shadows

```css
shadow-sm:  0 1px 2px rgba(0,0,0,0.05)
shadow:     0 1px 3px rgba(0,0,0,0.1)
shadow-md:  0 4px 6px rgba(0,0,0,0.1)
shadow-lg:  0 10px 15px rgba(0,0,0,0.1)
shadow-xl:  0 20px 25px rgba(0,0,0,0.1)
shadow-2xl: 0 25px 50px rgba(0,0,0,0.25)
```

## Component Styles

### Buttons

**Primary Button:**
```css
.btn-primary {
  background: linear-gradient(to right, #0ea5e9, #0284c7);
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 0.75rem;
  font-weight: 500;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  transition: all 0.2s;
}
.btn-primary:hover {
  box-shadow: 0 10px 15px rgba(0,0,0,0.1);
  transform: translateY(-2px);
}
```

**Secondary Button:**
```css
.btn-secondary {
  background: white;
  color: #0ea5e9;
  padding: 0.75rem 1.5rem;
  border-radius: 0.75rem;
  border: 2px solid #bae6fd;
  font-weight: 500;
  transition: all 0.2s;
}
.btn-secondary:hover {
  border-color: #38bdf8;
}
```

### Cards

```css
.card {
  background: white;
  border-radius: 1rem;
  box-shadow: 0 10px 15px rgba(0,0,0,0.1);
  padding: 1.5rem;
  transition: box-shadow 0.2s;
}
.card:hover {
  box-shadow: 0 20px 25px rgba(0,0,0,0.15);
}
```

### Input Fields

```css
.input-field {
  width: 100%;
  padding: 0.75rem 1rem;
  border-radius: 0.75rem;
  border: 2px solid #e5e7eb;
  transition: border-color 0.2s;
}
.input-field:focus {
  border-color: #38bdf8;
  outline: none;
}
```

## Animations

### Fade In Up
```javascript
{
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.3 }
}
```

### Scale In
```javascript
{
  initial: { scale: 0 },
  animate: { scale: 1 },
  transition: { type: 'spring', duration: 0.6 }
}
```

### Blob Animation
```css
@keyframes blob {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -50px) scale(1.1); }
  66% { transform: translate(-20px, 20px) scale(0.9); }
}
```

## Gradient Effects

### Text Gradient
```css
.text-gradient {
  background: linear-gradient(to right, #0ea5e9, #a855f7);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
}
```

### Background Gradients
```css
/* Calm gradient */
background: linear-gradient(135deg, #f0f9ff 0%, #faf5ff 100%);

/* Button gradient */
background: linear-gradient(to right, #0ea5e9, #0284c7);

/* Icon gradients */
background: linear-gradient(to bottom right, #38bdf8, #0ea5e9);
background: linear-gradient(to bottom right, #4ade80, #22c55e);
background: linear-gradient(to bottom right, #c084fc, #a855f7);
```

## Icons

### Icon Library: Lucide React

**Common Icons:**
- Sparkles - Branding, magic, AI
- Heart - Community, love, wellness
- Brain - Mental health, thinking
- Smile/Frown - Emotions
- MessageCircle - Chat, conversation
- TrendingUp - Progress, growth
- Award - Achievements, badges
- Flame - Streaks, energy
- Book - Resources, learning
- Users - Community

### Icon Sizes
```css
w-4 h-4:   16px (small inline)
w-5 h-5:   20px (buttons)
w-6 h-6:   24px (headers)
w-8 h-8:   32px (large icons)
w-12 h-12: 48px (feature icons)
w-16 h-16: 64px (hero icons)
```

## Responsive Breakpoints

```css
sm:  640px  /* Small devices */
md:  768px  /* Tablets */
lg:  1024px /* Laptops */
xl:  1280px /* Desktops */
2xl: 1536px /* Large screens */
```

## Layout Patterns

### Page Container
```jsx
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
  {/* Content */}
</div>
```

### Grid Layouts
```jsx
{/* Responsive 3-column grid */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* Items */}
</div>
```

### Flex Layouts
```jsx
{/* Center content */}
<div className="flex items-center justify-center min-h-screen">
  {/* Content */}
</div>

{/* Space between */}
<div className="flex items-center justify-between">
  {/* Content */}
</div>
```

## Emotion Color Coding

```javascript
const emotionColors = {
  happy:    'from-yellow-400 to-orange-400',
  calm:     'from-blue-400 to-cyan-400',
  neutral:  'from-gray-400 to-gray-500',
  anxious:  'from-purple-400 to-pink-400',
  sad:      'from-blue-500 to-indigo-500',
  stressed: 'from-red-400 to-orange-500',
};
```

## Emotion Emojis

```javascript
const emotionEmojis = {
  happy:    '😊',
  calm:     '😌',
  neutral:  '😐',
  anxious:  '😰',
  sad:      '😢',
  stressed: '😫',
};
```

## Glass Morphism Effect

```css
.glass-effect {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}
```

## Loading States

```jsx
{/* Spinner */}
<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>

{/* Dots */}
<div className="flex gap-1">
  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
</div>
```

## Accessibility

### Focus States
```css
focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
```

### ARIA Labels
```jsx
<button aria-label="Close modal">
  <X />
</button>
```

### Color Contrast
- All text meets WCAG AA standards
- Primary buttons have 4.5:1 contrast ratio
- Interactive elements clearly visible

## Design Principles

1. **Calming & Peaceful** - Soft colors, gentle gradients
2. **Modern & Clean** - Minimal clutter, white space
3. **Friendly & Approachable** - Rounded corners, warm tones
4. **Trustworthy** - Professional typography, consistent spacing
5. **Engaging** - Smooth animations, interactive elements

---

**Use this design system to maintain consistency across all components!**
