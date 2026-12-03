import type { Project } from "@/types"

import hfaHome from "@/assets/projects/house-for-all/hfa-home-1440.webp"
import hfaHomeSm from "@/assets/projects/house-for-all/hfa-home-720.webp"
import hfaOverview from "@/assets/projects/house-for-all/hfa-admin-overview-1440.webp"
import hfaOverviewSm from "@/assets/projects/house-for-all/hfa-admin-overview-720.webp"
import hfaForm from "@/assets/projects/house-for-all/hfa-form-errors-1440.webp"
import hfaFormSm from "@/assets/projects/house-for-all/hfa-form-errors-720.webp"
import hfaApprovals from "@/assets/projects/house-for-all/hfa-admin-approvals-1440.webp"
import hfaApprovalsSm from "@/assets/projects/house-for-all/hfa-admin-approvals-720.webp"
import hfaCategories from "@/assets/projects/house-for-all/hfa-admin-categories-1440.webp"
import hfaCategoriesSm from "@/assets/projects/house-for-all/hfa-admin-categories-720.webp"
import hfaMobile from "@/assets/projects/house-for-all/hfa-mobile-dashboard-780.webp"
import hfaMobileSm from "@/assets/projects/house-for-all/hfa-mobile-dashboard-390.webp"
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
        src: hfaHome,
        srcSmall: hfaHomeSm,
        width: 1440,
        height: 735,
        alt: "House For All homepage with a search bar for location, buy or rent and property type, above featured property cards with photos",
        caption: "Homepage: hero search and featured properties",
      },
      {
        src: hfaOverview,
        srcSmall: hfaOverviewSm,
        ...desktop,
        alt: "House For All admin overview with user, agent, listing and inquiry counts and bar charts of listings by status",
        caption: "Admin overview: platform statistics and listings by status",
      },
      {
        src: hfaApprovals,
        srcSmall: hfaApprovalsSm,
        ...desktop,
        alt: "Admin listings page with a waiting-for-approval queue showing Approve and Reject buttons, above a table of all listings with status tabs",
        caption: "Admin moderation: approve or reject pending listings",
      },
      {
        src: hfaForm,
        srcSmall: hfaFormSm,
        ...desktop,
        alt: "Add a property form showing validation errors such as Title must be at least 5 characters and Price is required",
        caption: "Listing form with Zod validation errors",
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
        src: hfaCategories,
        srcSmall: hfaCategoriesSm,
        ...desktop,
        alt: "Admin categories page listing Houses, Apartments, Condos, Land and Commercial with active toggles and edit buttons",
        caption: "Admin: categories can be renamed, described, hidden or shown",
      },
      {
        src: hfaMobile,
        srcSmall: hfaMobileSm,
        width: 780,
        height: 1688,
        alt: "Agent dashboard on a phone with statistic cards stacked in one column",
        caption: "Responsive agent dashboard on mobile",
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
    flagship: true,
    deepDive: {
      architecture: [
        {
          name: "Pages & components",
          detail: "React Router pages, shadcn/ui on Base UI. Never read storage.",
        },
        {
          name: "Hooks",
          detail:
            "TanStack Query hooks with a central query-key factory; mutations invalidate related queries.",
        },
        {
          name: "Services",
          detail:
            "Async functions that validate input with Zod and check permissions before any change.",
        },
        {
          name: "Mock database",
          detail: "One module over localStorage. Seeds itself, re-seeds if data is corrupted.",
        },
      ],
      architectureNote:
        "Each layer only talks to the one below it. To use a real backend (for example Supabase or a REST API), only the service functions need to change; hooks, pages and components can stay as they are.",
      permissions: [
        { action: "Browse and search active listings", user: true, agent: true, admin: true },
        { action: "Save favorites, edit own profile", user: true, agent: true, admin: true },
        { action: "Create a listing", user: false, agent: true, admin: true },
        {
          action: "Edit, delete or change status of a listing",
          user: false,
          agent: "own",
          admin: true,
        },
        { action: "Approve or reject pending listings", user: false, agent: false, admin: true },
        { action: "Manage inquiries", user: false, agent: "own", admin: true },
        { action: "Manage users, roles and categories", user: false, agent: false, admin: true },
      ],
      statusFlow: [
        { from: "Active", to: ["Draft", "Sold", "Rented"] },
        { from: "Draft", to: ["Active"] },
        { from: "Rejected", to: ["Pending"] },
        { from: "Sold / Rented", to: ["Active"] },
        { from: "Pending", to: [] },
      ],
      statusNote:
        "These are the moves an agent may make on their own listing. New agent listings start as pending, and only an admin can move a pending listing, so agents can never skip moderation. Sold is only offered for sale listings and rented only for rentals.",
      challenges: [
        {
          title: "Permissions that can't be bypassed from the UI",
          problem: "Hiding buttons is not security: a role sent from the UI could be faked.",
          solution:
            "The service layer always loads the acting user's role from the stored profile and checks pure permission functions (for example canManageProperty and getAllowedStatusTransitions) before every change. Route guards then only decide what to show.",
        },
        {
          title: "Shareable search results",
          problem: "Filters kept in component state are lost on reload and can't be shared.",
          solution:
            "Every filter, the sort order and the page number live in the URL. A parser reads them back and ignores anything invalid, such as unknown property types or negative numbers.",
        },
        {
          title: "Photo uploads without a server",
          problem: "Photos must fit in browser storage, which is limited to about 5 MB.",
          solution:
            "Uploads are checked for type and size (max 10 photos, 1.5 MB each), scaled down to 1280 px and re-encoded as JPEG. If storage still fills up, the app shows a clear 'storage is full' message and nothing is half-saved.",
        },
        {
          title: "Safe login redirects",
          problem: "Redirecting to a ?redirect= value after login can send users to another site.",
          solution:
            "Redirects are only allowed to same-site relative paths; anything else falls back to the homepage.",
        },
      ],
      testing: [
        {
          area: "Permissions",
          covers:
            "Who may create, edit, approve and change the status of listings, inquiries, profiles and users",
        },
        {
          area: "Property service",
          covers:
            "Filtering, sorting, pagination, pending vs active on create, cross-agent edits, cascading deletes",
        },
        { area: "Schemas", covers: "Zod validation rules for forms" },
        { area: "Helpers", covers: "URL filter parsing, formatting and other pure helpers" },
        {
          area: "Components",
          covers: "Property card and login page rendering with Testing Library",
        },
      ],
    },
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

/** The project featured in the hero and shown first. */
export const flagshipProject: Project = projects.find((project) => project.flagship) ?? projects[0]!
