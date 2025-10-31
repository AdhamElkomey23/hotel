# Ultra Luxury Hotel Website - Design Guidelines

## Design Approach

**Reference-Based Approach**: Drawing inspiration from premium hospitality leaders (Four Seasons, Aman Resorts, Ritz-Carlton) combined with modern web design patterns from luxury travel platforms. This creates a sophisticated, Instagram-worthy showcase that communicates exclusivity and premium service.

**Core Design Principles**:
- Generous whitespace to convey luxury and breathing room
- Bold typography hierarchy establishing immediate prestige
- Immersive full-bleed imagery showcasing the property
- Subtle, refined interactions that feel premium without distraction
- Editorial layout quality suitable for high-end publications

---

## Typography System

**Primary Headline Font**: Elegant serif (Playfair Display, Cormorant Garamond, or Bodoni Moda)
- Hero headline: text-6xl md:text-7xl lg:text-8xl, font-light tracking-tight
- Section headlines: text-4xl md:text-5xl lg:text-6xl, font-light
- Card titles: text-2xl md:text-3xl, font-normal

**Body Font**: Clean sans-serif (Inter, Montserrat, or Archivo)
- Large body text: text-lg md:text-xl, font-light leading-relaxed
- Standard body: text-base md:text-lg, font-normal leading-relaxed
- Labels/metadata: text-sm uppercase tracking-widest font-medium

**Hierarchy Strategy**: Dramatic size contrast between headlines and body creates luxury magazine aesthetic. Limit font weights to light/normal/medium for sophistication.

---

## Layout & Spacing System

**Tailwind Spacing Units**: Consistently use 4, 6, 8, 12, 16, 20, 24, 32 for predictable rhythm

**Section Padding**:
- Desktop: py-32 (128px top/bottom)
- Tablet: py-24 (96px)
- Mobile: py-16 (64px)

**Container Strategy**:
- Full-width hero and galleries: w-full
- Content sections: max-w-7xl mx-auto px-6 md:px-12
- Text-focused areas: max-w-4xl for optimal reading

**Grid Patterns**:
- Feature cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8
- Suite gallery: grid-cols-1 lg:grid-cols-2 gap-12
- Testimonials: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8

---

## Component Library

### Hero Section (Full Viewport)
- Full-screen background image (h-screen min-h-[600px])
- Centered content with dramatic headline + elegant subheadline
- Two CTAs: Primary "Reserve Your Stay" + Secondary "Explore Rooms" (blurred background backdrop-blur-md bg-white/20)
- Subtle scroll indicator at bottom
- Overlay gradient for text readability

### Amenities Showcase
- 4-column grid on desktop (2 on tablet, 1 on mobile)
- Each card: Large square image + Icon + Title + Brief description (2-3 lines)
- Features: Spa & Wellness, Fine Dining, Infinity Pool, Concierge Services
- Hover: Subtle image zoom effect

### Luxury Suites Gallery
- 2-column asymmetric layout on desktop
- Large featured image + Title + Description + Key features list + Starting price
- Include: Presidential Suite, Ocean View Suite, Garden Villa, Penthouse
- "View Details" link with arrow icon

### Premium Experiences Section
- Full-width background image with text overlay
- 3-column grid showcasing exclusive offerings
- Each: Icon + Headline + Description + "Learn More" link
- Experiences: Private Yacht Charter, Rooftop Champagne Dining, Signature Spa Rituals

### Testimonials
- 3-column card layout
- Each testimonial: Guest photo (circular, 80px) + 5-star rating + Quote + Guest name + Location
- Elegant quotation marks design element
- 6 testimonials total

### Achievement Statistics
- Single row, 4 columns (stack on mobile)
- Large numbers (text-5xl font-light) + Labels below
- Stats: "50+ Awards", "98% Guest Satisfaction", "5-Star Forbes Rating", "24/7 Concierge"

### Reservation CTA Section
- Split layout: Left side contact form, Right side location info + map placeholder
- Form fields: Name, Email, Check-in, Check-out, Guests, Special Requests
- Elegant single-line inputs with bottom border only
- "Request Reservation" button

### Footer
- Multi-column layout: Hotel info + Quick Links + Contact + Newsletter signup
- Social media icons
- Legal links + copyright
- Subtle top border separator

---

## Images

**Critical Image Placements**:

1. **Hero Section**: Full-screen luxury hotel exterior or infinity pool at sunset (1920x1080px minimum) - This is the statement piece
2. **Amenities (4 images)**: Spa treatment room, fine dining plated dish, infinity pool aerial view, concierge desk - all high-end photography style
3. **Suite Gallery (4 images)**: Presidential suite bedroom, ocean view balcony, garden villa exterior, penthouse living area
4. **Premium Experiences Background**: Rooftop terrace with city skyline at golden hour
5. **Testimonial Photos (6)**: Diverse guest headshots, professional quality
6. **Contact Section**: Embedded map or elegant location photo

**Image Treatment**: All images should feel cohesive - warm, inviting, professionally shot with consistent lighting. Avoid stock photo look; aim for editorial quality.

---

## Interaction & Animation Strategy

**Minimal, Refined Animations**:
- Fade-in on scroll for sections (opacity + slight Y-translation)
- Image hover: Subtle scale (1.05x) over 0.4s
- Button hover: Slight lift + shadow depth
- NO parallax, NO complex scroll-triggered effects
- Smooth scroll behavior for anchor links

**Performance**: Lazy load images below fold, optimize for mobile viewing (Instagram stories)

---

## Accessibility

- All interactive elements minimum 44px touch target
- Form inputs with clear labels and error states
- Contrast ratios meet WCAG AA standards
- Focus states visible on all interactive elements
- Alt text for all images describing luxury context

---

## Mobile-First Considerations

**Instagram Optimization**:
- Hero looks stunning in 9:16 story format
- Key sections work as individual story frames
- Readable typography at small sizes
- Touch-friendly spacing (minimum p-4 between elements)
- Fast loading for mobile networks

**Responsive Breakpoints**: Design works flawlessly at 375px (mobile), 768px (tablet), 1440px (desktop)