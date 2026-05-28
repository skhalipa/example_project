import { createFileRoute } from '@tanstack/react-router';
import ConfirmPage from "@/pages/auth/confirm.page.tsx";

export const Route = createFileRoute('/_auth/auth/confirm')({
  component: ConfirmPage,
});

