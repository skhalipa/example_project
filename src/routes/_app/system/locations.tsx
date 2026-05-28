import { createFileRoute } from '@tanstack/react-router'
import LocationsPage from "@/pages/system/locations/locations.page.tsx";

export const Route = createFileRoute('/_app/system/locations')({
  component: LocationsPage,
});
