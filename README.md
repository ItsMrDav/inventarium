# Inventarium

The name “Inventarium” comes from Classical Latin, derived from “inventarium” (meaning inventory, list, or detailed account of items), itself rooted in “invenire” — “to find” or “to discover.”

A modern inventory management system to track, analyze, and optimize your stock in real time.

Inventarium is a full-stack inventory management application built with Next.js, Prisma, and PostgreSQL. It provides features for tracking products, monitoring stock levels, and visualizing inventory analytics.

![Inventarium Dashboard Preview](./public/preview.png)

## Features

- **Authentication:** Secure user sign-up and sign-in provided by stack-auth.
- **Dashboard:** An overview of inventory metrics, including total products, total inventory value, low-stock items, and recently added products.
- **Inventory Management:** A paginated and searchable list of all products.
- **Product Operations:** Users can create and delete products.
- **Data Visualization:** A chart displaying product creation trends over time.

## Folder Structure

```
inventarium/
├── app/        # Next.js App Router pages & routes
├── lib/        # Server actions, Prisma, and auth logic
├── prisma/     # Prisma schema and migrations
├── components/ # Reusable UI components
├── public/     # Static assets
└── stack/      # Authentication
```

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **ORM:** [Prisma](https://www.prisma.io/)
- **Database:** [PostgreSQL](https://www.postgresql.org/)
- **Authentication:** [Stack](https://www.stack-auth.com/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Validation:** [Zod](https://zod.dev/)

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- Node.js (v18 or later)
- npm, yarn, or pnpm
- A PostgreSQL database

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/inventarium.git
    cd inventarium
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the root of your project and add the following variables. You can get the Stack variables from your Stack project dashboard.

    ```env
    # PostgreSQL connection string
    DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"

    # Stack Auth environment variables
    NEXT_PUBLIC_STACK_PROJECT_ID='YOUR_STACK_PROJECT_ID'
    NEXT_PUBLIC_STACK_PUBLISHABLE_CLIENT_KEY='YOUR_STACK_CLIENT_KEY'
    ```

4.  **Apply database migrations:**
    This will create the `Product` table in your database as defined in [`prisma/schema.prisma`](prisma/schema.prisma).

    ```bash
    npx prisma migrate dev
    ```

5.  **Seed the database (Optional):**
    To populate the database with sample product data, run the seed script.

    ```bash
    npx prisma db seed
    ```

6.  **Run the development server:**
    ```bash
    npm run dev
    ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
