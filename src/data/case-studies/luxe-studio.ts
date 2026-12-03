import type { CaseStudy } from "../types";

export const luxeStudio: CaseStudy = {
  sections: [
    {
      heading: "Overview",
      body: [
        "Luxe Studio is a full-stack appointment management system for premium salons and beauty studios. Customers get an easy booking flow, and administrators get a dashboard to manage services, monitor bookings and control appointment statuses. The backend is built to scale, with secure authentication, RESTful APIs and database management.",
      ],
    },
    {
      heading: "The problem",
      body: [
        "Traditional salons often take bookings through phone calls, WhatsApp messages and paper calendars. That leads to double bookings, appointments that are hard to track, and customer information spread across places.",
        "I built a digital replacement: online booking, central booking management, service management and a dedicated admin control panel.",
      ],
    },
    {
      heading: "Features",
      list: [
        "Customer booking: browse services and book an appointment for a chosen date and time.",
        "Authentication: JWT-based, with protected routes and role-based access control for admin operations.",
        "Admin dashboard: salon staff manage services and monitor customer appointments.",
        "Booking management: each appointment moves from Pending to Confirmed, then to Completed or Cancelled, with status tracking and validation rules.",
        "REST API: clean endpoints such as GET /services and PATCH /bookings/:id/status.",
      ],
    },
    {
      heading: "Architecture",
      table: {
        head: ["Layer", "Implementation"],
        rows: [
          [
            "Frontend",
            "Responsive UI in Next.js 15, TypeScript and Tailwind CSS, built from reusable components",
          ],
          [
            "Backend",
            "Modular NestJS app with JWT authentication, REST APIs, Swagger documentation and separated business logic",
          ],
          [
            "Database",
            "Relational models for users, services and bookings in Neon PostgreSQL, using TypeORM with strict entity relationships",
          ],
        ],
      },
    },
    {
      heading: "What was hard",
      list: [
        "Access control. Admin features had to be protected while public booking stayed open and easy. JWT authentication with NestJS route guards secures private endpoints and leaves public data accessible.",
        "Data integrity. Every booking had to map to an existing service and user, with no orphaned records. TypeORM entities define strict One-to-Many and Many-to-One relationships between services, users and bookings.",
        "Separate deployments. The frontend and backend run in separate environments. They are deployed separately on cloud platforms, with environment variables and production database connections configured securely.",
      ],
    },
  ],
};
