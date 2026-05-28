import { createFileRoute } from '@tanstack/react-router'
import ArchivePage from "@/pages/archive/archive.page.tsx";

export const Route = createFileRoute('/_app/archive')({
  component: ArchivePage,
});
