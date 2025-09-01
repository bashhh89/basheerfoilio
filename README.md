# BasheerFolio - Portfolio ## Project Structure

```
basheerfolio/
├── app/
│   ├── (showcase)/       # Public-facing pages
│   │   ├── portfolio/    # Solutions Hub with categorized tools
│   │   └── ...
│   ├── (dashboard)/      # Admin dashboard pages
│   │   ├── dashboard/    # Main dashboard with stats and controls
│   │   └── ...
│   └── ...
├── components/
│   ├── ui/               # shadcn/ui components
│   └── ...
└── ...
```

## Solutions Hub

The Solutions Hub presents a collection of AI-powered tools categorized into:

- Process Automation
- Data & Intelligence
- Conversational AI
- Custom Tools & MVPs

Each solution is displayed as a product card with title, description, key features, and call-to-action buttons for demos and inquiries.

## Admin Dashboard

The admin dashboard provides a private interface for managing content, viewing analytics, and handling inquiries from the portfolio site.

## License

All rights reserved.

A modern, minimalist portfolio and admin dashboard platform built with Next.js 14, TypeScript, Tailwind CSS, and shadcn/ui. This project showcases a collection of AI-powered solutions presented as productized offerings.

## Features

- **Modern Tech Stack**: Next.js 14 (App Router), TypeScript, Tailwind CSS, shadcn/ui
- **Dark Mode**: Default dark theme with minimalist aesthetic
- **Route Groups**: Separates public-facing showcase pages from private admin dashboard
- **Solutions Hub**: Interactive, categorized display of tools and solutions using shadcn/ui Tabs
- **Admin Dashboard**: Comprehensive admin interface with analytics and management capabilities

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
