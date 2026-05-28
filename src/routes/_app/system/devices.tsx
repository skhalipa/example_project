import { createFileRoute } from '@tanstack/react-router'
import DevicesPage from "@/pages/system/devices/devices.page.tsx";

export const Route = createFileRoute('/_app/system/devices')({
  component: DevicesPage,
});