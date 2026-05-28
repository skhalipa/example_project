import { createFileRoute } from '@tanstack/react-router'
import UsersPage from "@/pages/system/users/users.page.tsx";

export const Route = createFileRoute('/_app/system/users')({
  component: UsersPage,
});
