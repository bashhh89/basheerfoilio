# BasheerFolio - Development Instructions

This document provides instructions and guidelines for developing the BasheerFolio project, a personal portfolio and admin dashboard platform.

## Architecture Overview

The BasheerFolio platform is structured around two main areas:

1. **Public Showcase** - The client-facing portfolio website
2. **Admin Dashboard** - The private administrative interface

### Route Groups

The project uses Next.js Route Groups to organize these areas:
- `app/(showcase)/*` - Contains all public-facing pages
- `app/(dashboard)/*` - Contains all admin dashboard pages

## Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Package Manager**: pnpm

## Development Guidelines

### Styling Conventions

- Use Tailwind CSS for all styling
- Maintain the dark, minimalist theme throughout the application
- Use the gray color palette as the base with accent colors for specific elements
- Follow the shadcn/ui component patterns for consistency

### Component Structure

- Reusable UI components should be placed in `components/ui/`
- Page-specific components should be placed in `components/[page-name]/`
- Layout components should be placed in the appropriate route group layout files

### The Solutions Hub

The portfolio page functions as a "Solutions Hub" with the following structure:

1. **Tabs Navigation** - Categories of solutions (Process Automation, Data & Intelligence, etc.)
2. **Solution Cards** - Each solution is displayed as a product card with:
   - Title and short description
   - Detailed paragraph
   - Key features list
   - Action buttons (Demo and Quote)

When adding new solutions:
1. Add them to the appropriate category in the `solutionCategories` array
2. Follow the existing data structure pattern
3. Ensure each solution has a unique ID
4. Create any necessary demo pages in the `app/(showcase)/demo/[id]` directory

## Deployment

The application is designed to be deployed on Vercel or any platform supporting Next.js applications.

## Future Enhancements

Planned features for future development:
- User authentication for the admin dashboard
- Integration with a CMS for dynamic content
- Analytics dashboard with real visitor data
- Contact form with email notification system
