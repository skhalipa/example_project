import { createFileRoute } from '@tanstack/react-router'
import LogsPage from "@/pages/system/logs/logs.page.tsx";

export const Route = createFileRoute('/_app/system/logs')({
  component: LogsPage,
});
