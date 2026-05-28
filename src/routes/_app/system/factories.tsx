import { createFileRoute } from '@tanstack/react-router'
import FactoriesPage from "@/pages/system/factories/factories.page.tsx";

export const Route = createFileRoute('/_app/system/factories')({
  component: FactoriesPage,
});
