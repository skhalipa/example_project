import { createFileRoute } from '@tanstack/react-router'
import DhcpPage from "@/pages/system/dhcp/dhcp.page.tsx";

export const Route = createFileRoute('/_app/system/dhcp')({
  component: DhcpPage,
});
