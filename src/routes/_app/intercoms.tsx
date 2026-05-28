import { createFileRoute } from '@tanstack/react-router'
import IntercomsPage from "@/pages/intercoms/intercoms.page.tsx";

export const Route = createFileRoute('/_app/intercoms')({
  component: IntercomsPage,
});
