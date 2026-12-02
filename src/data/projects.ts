import type { Project } from "@/types"

import hfaOverview from "@/assets/projects/house-for-all/hfa-admin-overview-1440.webp"
import hfaOverviewSm from "@/assets/projects/house-for-all/hfa-admin-overview-720.webp"
import hfaNew from "@/assets/projects/house-for-all/hfa-agent-new-1440.webp"
import hfaNewSm from "@/assets/projects/house-for-all/hfa-agent-new-720.webp"
import hfaLogin from "@/assets/projects/house-for-all/hfa-login-1440.webp"
import hfaLoginSm from "@/assets/projects/house-for-all/hfa-login-720.webp"
import hfaUsers from "@/assets/projects/house-for-all/hfa-admin-users-1440.webp"
import hfaUsersSm from "@/assets/projects/house-for-all/hfa-admin-users-720.webp"
import hfaInquiries from "@/assets/projects/house-for-all/hfa-agent-inquiries-1440.webp"
import hfaInquiriesSm from "@/assets/projects/house-for-all/hfa-agent-inquiries-720.webp"

import furLight from "@/assets/projects/furniture-shop/fur-home-light-1440.webp"
import furLightSm from "@/assets/projects/furniture-shop/fur-home-light-720.webp"
import furDark from "@/assets/projects/furniture-shop/fur-home-1440.webp"
import furDarkSm from "@/assets/projects/furniture-shop/fur-home-720.webp"
import furBlog from "@/assets/projects/furniture-shop/fur-blog-1440.webp"
import furBlogSm from "@/assets/projects/furniture-shop/fur-blog-720.webp"
import furMobile from "@/assets/projects/furniture-shop/fur-mobile-menu-780.webp"
import furMobileSm from "@/assets/projects/furniture-shop/fur-mobile-menu-390.webp"

const desktop = { width: 1440, height: 900 }

export const projects: Project[] = [
  {
    slug: "house-for-all",
    title: "House For All",
    tagline: "Real estate listing platform for Thailand",
    category: "Web application · React + TypeScript",
    summary:
      "A real estate platform where visitors search houses, condos, land and commercial spaces for sale or rent, agents manage their listings and inquiries, and admins moderate the whole platform.",
    overview: [
      "House For All lets people browse, search and save properties across Thailand, contact agents, and manage listings from an agent dashboard and an admin panel. It has three roles (user, agent and admin), and each one sees a different part of the app.",
      "It runs as a demo with no backend: listings, users, inquiries, favorites and uploaded photos are seed data stored in the browser's localStorage. The UI never touches storage directly. Pages call TanStack Query hooks, the hooks call async services, and only the services read and write the mock database, so a real API can replace the services later without changing the pages.",
    ],
    stack: [
      "React 19",
      "TypeScript (strict)",
      "Vite",
      "Tailwind CSS v4",
      "shadcn/ui (Base UI)",
      "React Router",
      "TanStack Query",
      "Zustand",
      "React Hook Form",
      "Zod",
      "Vitest",
      "Testing Library",
    ],
    highlights: [
      "Role-based access for users, agents and admins",
      "Property search with filters, sorting and pagination kept in the URL",
      "Agent and admin dashboards for listings, photo uploads, inquiries and approvals",
    ],
    features: [
      {
        title: "Visitors",
        items: [
          "Homepage hero search by location, buy or rent, and property type, plus featured and latest listings",
          "Search page with keyword, type, sale/rent, city, price, bedroom, bathroom and area filters, sorting and pagination; every filter lives in the URL so result pages can be shared",
          "Property detail pages with a photo gallery (arrow keys, thumbnails, full-screen lightbox), specs, amenities, agent card, contact form and similar properties",
          "Register and log in (mock authentication)",
        ],
      },
      {
        title: "Logged-in users",
        items: [
          "Save favorites with a heart button",
          "Edit their own profile; contact forms are prefilled from it",
        ],
      },
      {
        title: "Agents",
        items: [
          "Dashboard overview with listing and inquiry statistics",
          "Listings table with status tabs",
          "Create and edit listings with validation, amenity checkboxes and photo upload (up to 10 photos, resized automatically)",
          "Status actions: unpublish, republish, mark sold or rented, resubmit rejected listings",
          "Inquiries inbox to read messages and mark them contacted or closed",
        ],
      },
      {
        title: "Admins",
        items: [
          "Platform statistics with simple bar charts",
          "Approve or reject pending listings, feature listings on the homepage, delete any listing",
          "Manage users and roles, and manage categories (rename, describe, hide or show)",
        ],
      },
    ],
    engineering: [
      "Layered architecture: pages and components → TanStack Query hooks → async services → mock database. Only the service layer touches storage.",
      "Permission rules live in the service layer, not just in the UI: the acting user's role is always read from the stored profile, agents can only change their own listings, and new agent listings start as pending until an admin approves them.",
      "Forms use React Hook Form with Zod schemas, so the same rules validate both the form and the data.",
      "Every page is lazy-loaded with React Router, and large libraries are split into their own cacheable chunks in the Vite build.",
      "64 automated tests across 6 files (Vitest + Testing Library) cover permissions, services, schemas, helpers and UI components.",
    ],
    screenshots: [
      {
        src: hfaOverview,
        srcSmall: hfaOverviewSm,
        ...desktop,
        alt: "House For All admin overview with user, agent, listing and inquiry counts and bar charts of listings by status",
        caption: "Admin overview: platform statistics and listings by status",
      },
      {
        src: hfaNew,
        srcSmall: hfaNewSm,
        ...desktop,
        alt: "Add a property form with basic information, price and size, and location fields",
        caption: "Agent dashboard: validated form for creating a listing",
      },
      {
        src: hfaInquiries,
        srcSmall: hfaInquiriesSm,
        ...desktop,
        alt: "Agent inquiries inbox listing messages from visitors with their status",
        caption: "Agent inquiries inbox",
      },
      {
        src: hfaUsers,
        srcSmall: hfaUsersSm,
        ...desktop,
        alt: "Admin user management table with roles and actions",
        caption: "Admin: manage users and roles",
      },
      {
        src: hfaLogin,
        srcSmall: hfaLoginSm,
        ...desktop,
        alt: "Login page with one-click demo accounts for admin, agent and user roles",
        caption: "Login with one-click demo accounts for each role",
      },
    ],
    repoUrl: "https://github.com/mo10han25karki-oss/home-for-all",
    liveUrl: "https://home-for-all-chi.vercel.app/",
    demoNote: "Demo accounts are listed on the login page, so you can try every role.",
    runLocally: ["npm install", "npm run dev", "npm test"],
  },
  {
    slug: "furniture-shop",
    title: "Furniture Shop",
    tagline: "Modern furniture e-commerce frontend",
    category: "Frontend web app · React + TypeScript",
    summary:
      "A responsive furniture store frontend with nested routing, a product carousel, blog cards and a dark/light theme, built with shadcn/ui on Base UI.",
    overview: [
      "Furniture Shop is a modular React + TypeScript frontend for a furniture store. It was my project for learning how to structure a React app: a shared root layout, nested routes, reusable UI components and typed data.",
      "Products and blog posts come from typed data files, and the interface is built from shadcn/ui components on top of Base UI.",
    ],
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS v4",
      "shadcn/ui (Base UI)",
      "React Router",
      "Embla Carousel",
      "Lucide",
      "ESLint",
      "Prettier",
    ],
    highlights: [
      "Nested routing for home, blog and error pages with React Router",
      "Desktop navigation, mobile slide-out menu and dark/light theme toggle",
      "Auto-playing product carousel and reusable blog cards from typed data",
    ],
    features: [
      {
        title: "Layout and navigation",
        items: [
          "Root layout with a fixed header and footer shared by every page",
          "Desktop navigation menu with a products dropdown",
          "Mobile slide-out menu (sheet) with an accordion for product categories",
          "Error page for unknown routes",
        ],
      },
      {
        title: "Content",
        items: [
          "Hero section with call-to-action buttons",
          "Auto-playing product carousel built with Embla, with previous and next controls",
          "Recent blog posts on the home page and a full blog list page, rendered from typed data with a reusable card component",
        ],
      },
      {
        title: "Theming",
        items: ["Dark and light theme toggle, saved in localStorage"],
      },
    ],
    engineering: [
      "Routes are defined in one place with createBrowserRouter: a root layout with nested children, and a blog layout with its own nested routes.",
      "Navigation items live in a typed site config, so the desktop and mobile menus render from the same data.",
      "A small ThemeProvider context stores the theme choice and applies the dark or light class to the document.",
    ],
    screenshots: [
      {
        src: furLight,
        srcSmall: furLightSm,
        ...desktop,
        alt: "Furniture Shop home page in light mode with a hero, a green sofa and a product carousel",
        caption: "Home page, light theme",
      },
      {
        src: furDark,
        srcSmall: furDarkSm,
        ...desktop,
        alt: "Furniture Shop home page in dark mode",
        caption: "Home page, dark theme",
      },
      {
        src: furBlog,
        srcSmall: furBlogSm,
        ...desktop,
        alt: "Blog list page with a grid of post cards showing photos, titles and authors",
        caption: "Blog list rendered from typed data",
      },
      {
        src: furMobile,
        srcSmall: furMobileSm,
        width: 780,
        height: 1688,
        alt: "Furniture Shop on a phone with the slide-out navigation menu open",
        caption: "Mobile slide-out menu",
      },
    ],
    repoUrl: "https://github.com/mo10han25karki-oss/furniture",
    liveUrl: "https://furniture-drab-chi.vercel.app/",
    runLocally: ["npm install", "npm run dev"],
  },
]

export function getProject(slug: string | undefined): Project | undefined {
  return projects.find((project) => project.slug === slug)
}
