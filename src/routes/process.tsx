import { createFileRoute, redirect } from "@tanstack/react-router";

// Old URL kept so existing links and search results still resolve.
export const Route = createFileRoute("/process")({
  beforeLoad: () => {
    throw redirect({ to: "/services", statusCode: 301 });
  },
});
