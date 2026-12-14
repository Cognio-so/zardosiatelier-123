import { createFileRoute, redirect } from "@tanstack/react-router";

// Old URL kept so existing links and search results still resolve.
export const Route = createFileRoute("/industries")({
  beforeLoad: () => {
    throw redirect({ to: "/expertise", statusCode: 301 });
  },
});
