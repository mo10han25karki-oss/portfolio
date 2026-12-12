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

import furHome from "@/assets/projects/furniture-shop/fur-home-1440.webp"
import furHomeSm from "@/assets/projects/furniture-shop/fur-home-720.webp"
import furProducts from "@/assets/projects/furniture-shop/fur-products-1440.webp"
import furProductsSm from "@/assets/projects/furniture-shop/fur-products-720.webp"
import furDetail from "@/assets/projects/furniture-shop/fur-product-detail-1440.webp"
import furDetailSm from "@/assets/projects/furniture-shop/fur-product-detail-720.webp"
import furFilter from "@/assets/projects/furniture-shop/fur-filter-validation-1440.webp"
import furFilterSm from "@/assets/projects/furniture-shop/fur-filter-validation-720.webp"
import furBlog from "@/assets/projects/furniture-shop/fur-blog-detail-1440.webp"
import furBlogSm from "@/assets/projects/furniture-shop/fur-blog-detail-720.webp"
import furLogin from "@/assets/projects/furniture-shop/fur-login-1440.webp"
import furLoginSm from "@/assets/projects/furniture-shop/fur-login-720.webp"
import furDark from "@/assets/projects/furniture-shop/fur-product-dark-1440.webp"
import furDarkSm from "@/assets/projects/furniture-shop/fur-product-dark-720.webp"
import furMobile from "@/assets/projects/furniture-shop/fur-mobile-product-780.webp"
import furMobileSm from "@/assets/projects/furniture-shop/fur-mobile-product-390.webp"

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
      "A responsive furniture store frontend with a product catalog, product detail pages with a validated add-to-cart form, blog posts, sign-in pages and a dark/light theme, built with shadcn/ui on Base UI.",
    overview: [
      "Furniture Shop is a modular React + TypeScript frontend for a furniture store. It started as my project for learning how to structure a React app, and has grown into a fuller shop: a product catalog with a filter form, product detail pages with an add-to-cart form, blog posts, and sign-in and sign-up pages.",
      "Products, blog posts and the signed-in user come from typed data files; there is no backend yet, so forms validate input and confirm actions in the UI. The interface is built from shadcn/ui components on top of Base UI, with forms handled by React Hook Form and Zod.",
    ],
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS v4",
      "shadcn/ui (Base UI)",
      "React Router",
      "React Hook Form",
      "Zod",
      "Embla Carousel",
      "Sonner",
      "DOMPurify",
      "Lucide",
    ],
    highlights: [
      "Product catalog and detail pages with nested React Router routes",
      "Add-to-cart quantity form and product filter, validated with React Hook Form and Zod",
      "Blog posts with sanitized rich text, sign-in pages and a dark/light theme",
    ],
    features: [
      {
        title: "Shopping",
        items: [
          "Product catalog with product cards showing price, discounted price and a sold-out state",
          "Filter form for materials and furniture types, with checkboxes validated by Zod",
          "Product detail page with an auto-playing image carousel, stock count, star rating, favourite button and a description accordion",
          "Add-to-cart form with a quantity stepper (whole numbers from 0 to 99) and a toast confirmation",
          'Horizontally scrolling "More products" row and pagination controls',
        ],
      },
      {
        title: "Content",
        items: [
          "Hero section, auto-playing product carousel and featured products on the home page",
          "Blog list and blog detail pages; post HTML is sanitized with DOMPurify before it is rendered",
          "Sidebar linking to the other blog posts",
        ],
      },
      {
        title: "Layout and account",
        items: [
          "Shared root layout with a fixed header and footer",
          "Desktop navigation menu with a products dropdown, and a mobile slide-out menu",
          "Sign-in and sign-up pages with their own full-screen layout",
          "Avatar dropdown menu in the header for the signed-in user",
          "Dark and light theme toggle, saved in localStorage",
        ],
      },
    ],
    engineering: [
      "Routes are defined in one place with createBrowserRouter: a root layout with nested product and blog routes (list and :id detail pages), and separate top-level routes for login and register.",
      "Forms use React Hook Form with Zod schemas. The quantity input blocks decimal and negative keys, and the schema enforces whole numbers between 0 and 99.",
      "Blog post bodies are HTML strings, so they are passed through DOMPurify before rendering to prevent script injection.",
      "Prices are formatted with Intl.NumberFormat, and products, posts and the user are typed in a shared types file.",
      "Navigation items live in a typed site config, so the desktop and mobile menus render from the same data.",
    ],
    screenshots: [
      {
        src: furHome,
        srcSmall: furHomeSm,
        ...desktop,
        alt: "Furniture Shop home page with a hero, a green sofa and an auto-playing product carousel",
        caption: "Home page with hero and product carousel",
      },
      {
        src: furProducts,
        srcSmall: furProductsSm,
        ...desktop,
        alt: "All Products page with a filter sidebar for materials and furniture types next to a grid of product cards with Add to Cart buttons",
        caption: "Product catalog with filter sidebar",
      },
      {
        src: furDetail,
        srcSmall: furDetailSm,
        ...desktop,
        alt: "Nordic Chair product page with image, price, stock, star rating, quantity stepper, Buy Now and Add to Cart buttons, and a toast saying the product was added to the cart",
        caption: "Product detail with add-to-cart toast",
      },
      {
        src: furFilter,
        srcSmall: furFilterSm,
        ...desktop,
        alt: "Product filter showing red validation messages asking to select at least one category and one type",
        caption: "Filter form validation with Zod",
      },
      {
        src: furBlog,
        srcSmall: furBlogSm,
        ...desktop,
        alt: "Blog post page with title, author, date, a large photo and a sidebar of other posts",
        caption: "Blog post with other posts sidebar",
      },
      {
        src: furLogin,
        srcSmall: furLoginSm,
        ...desktop,
        alt: "Sign In page with phone number and password fields beside a photo of a living room",
        caption: "Sign-in page",
      },
      {
        src: furDark,
        srcSmall: furDarkSm,
        ...desktop,
        alt: "Product detail page for the Kruzo Aero Chair in dark mode",
        caption: "Product detail, dark theme",
      },
      {
        src: furMobile,
        srcSmall: furMobileSm,
        width: 780,
        height: 1688,
        alt: "Furniture Shop product page on a phone with the image, price, rating and quantity stepper stacked in one column",
        caption: "Product page on mobile",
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
