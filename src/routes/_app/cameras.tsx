import { createFileRoute } from '@tanstack/react-router'
import CamerasPage from "@/pages/cameras/cameras.page.tsx";

export const Route = createFileRoute('/_app/cameras')({
  component: CamerasPage,
});

