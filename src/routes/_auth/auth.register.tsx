import { createFileRoute } from '@tanstack/react-router';
import RegisterPage from "@/pages/auth/register.page.tsx";

export const Route = createFileRoute('/_auth/auth/register')({
  component: RegisterPage,
});
