import { createFileRoute } from '@tanstack/react-router'
import BarriersPage from "@/pages/barriers/barriers.page.tsx";

export const Route = createFileRoute('/_app/barriers')({
  component: BarriersPage,
});
