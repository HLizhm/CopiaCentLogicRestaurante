# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Current State

This project is a prototype for a restaurant management system, integrating a React frontend with a Node.js backend. The backend adheres to the **Service Repository Pattern**, ensuring a clean separation of concerns.

### Backend Integration

- The backend provides APIs for managing menu items, orders, staff, and more.
- New feature: Toggle menu item availability for managers.

For more details, refer to the `backend/README.md` and `PrototypeSummary.md`.

## New Features

### Toggle Menu Item Availability
- Managers can now toggle the availability of menu items directly from the backend.
- This feature adheres to the Service Repository Pattern, ensuring a clean separation of concerns.

### Backend Integration
- The backend now includes a `toggleMenuItemAvailability` route, controller, service, and repository method for managing menu item availability.
