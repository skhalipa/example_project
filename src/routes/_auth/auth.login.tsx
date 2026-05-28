import { createFileRoute } from '@tanstack/react-router';
import LoginPage from "@/pages/auth/login.page.tsx";

export const Route = createFileRoute('/_auth/auth/login')({
  component: LoginPage,
});
