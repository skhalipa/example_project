import { createFileRoute } from '@tanstack/react-router';
import RecoveryPage from "@/pages/auth/recovery.page.tsx";

export const Route = createFileRoute('/_auth/auth/recovery')({
  component: RecoveryPage,
});
