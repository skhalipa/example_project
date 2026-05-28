import { createFileRoute } from '@tanstack/react-router'
import MonitoringPage from "@/pages/system/monitoring/monitoring.page.tsx";

export const Route = createFileRoute('/_app/system/monitoring')({
  component: MonitoringPage,
});
