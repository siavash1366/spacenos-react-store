# Interview Notes — Nexa Store

Be able to explain these points in your own words.

## 1. Why React?
React lets the UI be split into reusable components and makes interactive state such as the cart and filters easier to manage.

## 2. Where is the REST API call?
`src/hooks/useProducts.js` fetches product data from DummyJSON. It tracks three states: loading, success, and error. The hook also exposes a retry function.

## 3. What is state in this project?
Examples:
- Search text
- Selected category
- Sort order
- Cart drawer open/closed state
- Cart items and quantities

## 4. Why use `useMemo`?
The filtered/sorted product list and cart totals are derived values. `useMemo` prevents recalculating them on unrelated renders.

## 5. How is the cart persisted?
The cart is stored in browser `localStorage`. The initial cart reads from storage, and an effect writes changes back.

## 6. How is responsive design handled?
Tailwind's mobile-first responsive utilities change grids and layout at `sm`, `md`, `lg`, and `xl` breakpoints.

## 7. What happens if the API fails?
The UI shows an explicit error state and a Retry button rather than leaving the page blank.

## 8. What would you improve for production?
Add routing, tests, stronger API caching, server-side validation, a real backend/payment flow, analytics, image optimization, and authentication where required.
