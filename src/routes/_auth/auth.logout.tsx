import { createFileRoute } from '@tanstack/react-router';
import LogoutPage from "@/pages/auth/logout.page.tsx";

export const Route = createFileRoute('/_auth/auth/logout')({
  component: LogoutPage
});
