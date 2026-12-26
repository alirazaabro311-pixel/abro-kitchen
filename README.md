# ABRO'S KITCHEN — Restaurant Website

A responsive HTML, CSS and JavaScript restaurant website with:
- Your supplied logo in `images/logo.webp`
- Automatic hero slider (arrows, dots and mobile swipe)
- Responsive navigation and active section highlight
- Menu category filters and editable sample menu/prices
- Working front-end cart with quantities and subtotal
- WhatsApp order message handoff
- Gallery lightbox, offers, contact form validation and scroll reveals

## Run in VS Code
1. Extract `abro-kitchen.zip`.
2. Open the `abro-kitchen` folder in Visual Studio Code.
3. Install the **Live Server** extension if you do not already have it.
4. Right-click `index.html` and choose **Open with Live Server**.

You can also open `index.html` directly in a browser, but Live Server is recommended.

## Important customization
Open `js/script.js`:
- `WHATSAPP_NUMBER`: currently `923048094120` (international format, digits only).
- `CONTACT_EMAIL`: currently `alirazaabro311@gmail.com`.
- `menuItems`: edit dish names, descriptions, categories, sample prices and image URLs.

In `index.html`:
- Contact location is currently Hyderabad, Sindh, Pakistan.
- Restaurant address and opening hours are placeholders because exact details were not provided.
- Sample testimonials are clearly marked and should be replaced with real reviews.
- Offer cards are sample promotions; confirm actual deals and prices before publishing.

## Images and internet
Food photography is loaded from Unsplash image URLs, and Google Fonts are loaded online. An internet connection is required for those remote assets. Your logo is stored locally in `images/logo.webp`.

## Ordering and contact limitations
The cart is a front-end demo. The WhatsApp button opens WhatsApp with a prefilled order message so the customer can review and send it. It does not submit an order to a restaurant system. The contact form validates fields and opens the visitor's email application with a prepared email; it does not send automatically.

## Before publishing
- Confirm menu prices, offers, delivery policy, address and opening hours.
- Replace sample testimonials with genuine customer reviews and permission.
- Add real social media profile links.
- Verify that all selected food image URLs are suitable for your intended use.
