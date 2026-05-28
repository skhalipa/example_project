import { createFileRoute } from '@tanstack/react-router';
import ResetPage from "@/pages/auth/reset.page.tsx";

export const Route = createFileRoute('/_auth/auth/reset')({
  component: ResetPage,
});
