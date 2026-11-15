# Project memory

## Product intent & audience

- THE URBAN PLATE: fictional premium restaurant in Kampala, Uganda.
- Single-page marketing website for a restaurant business, optimized to convert visitors into paying customers via WhatsApp ordering.
- Audience: local Kampala diners and visitors seeking a quality dining experience.
- Primary conversion actions: "Order on WhatsApp" and "Explore Our Menu".

## Brand personality & voice

- Elegant, warm, luxurious but approachable.
- Tagline: "GOOD FOOD. GREAT MOMENTS."
- Copy tone: inviting, food-loving, service-oriented ("served with love", "freshly prepared").
- Restaurant story emphasizes passion for food, fresh ingredients, and excellent service.

## Visual design & UX direction

- Color palette: warm cream, deep charcoal, burnt orange (accent).
- Premium restaurant aesthetic: generous spacing, rounded image corners, modern layouts.
- Typography: elegant fonts with bold headings (serif-style display headings inferred for luxury feel).
- Real license-free stock photography throughout — food, interior, drinks, customers.
- Smooth scroll-triggered fade-in animations via a shared reveal-on-scroll hook.
- Subtle hover effects on gallery and interactive elements.
- Sticky navigation with active-section highlighting; working mobile hamburger menu.
- Floating WhatsApp button fixed bottom-right with a pop-up tip.
- Fully responsive across mobile, tablet, desktop.
- Accessible HTML elements and labels throughout.
- Avoid: generic template look, placeholder-looking layouts, broken images.

## Decisions, constraints & rationale

- Single-page React app with section-based navigation (Home, About, Menu, Gallery, Contact) rather than multi-page routing.
- Tech stack: React + Vite + Tailwind CSS + Lucide React icons (per `.bolt/prompt` constraints; no extra UI packages installed).
- Path alias `@/` maps to `src/` for imports (per `.bolt/prompt`).
- Supabase chosen for contact form submission storage; a table with security rules was created. Client reads env vars exposed to frontend.
- WhatsApp integration: all "Order" buttons open WhatsApp with prefilled messages (dish-specific for menu items). Phone number is a placeholder stored in one location for easy editing.
- Menu: 5 categories (Breakfast, Main Dishes, Burgers & Fast Food, Drinks, Desserts), 20 dishes with UGX prices, descriptions, images, and per-item Order buttons.
- Gallery: filterable categories (Meals, Interior, Drinks, Moments) with hover effects.
- Testimonials: 3 customer reviews with names and star ratings.
- Contact form fields: name, phone, message; success/error states.
- SEO/Open Graph metadata included.
- Shared data file centralizes menu, gallery, and testimonial content.

## Open questions & assumptions

- WhatsApp phone number is a fictional placeholder (+256 700 000 000); owner must replace it before launch.
- Contact details (phone, email, exact address) are placeholders and need real values.
- Supabase project URL and anon key must be configured in env vars for contact form to function in production.
- Google Maps embed uses a placeholder location; needs real coordinates/address.
- Stock photos are license-free but may want to be swapped for actual restaurant photography before production launch.
- No online payment or table reservation system implemented — ordering is WhatsApp-only by design.