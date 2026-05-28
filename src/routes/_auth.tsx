import {createFileRoute, redirect} from '@tanstack/react-router'
import AuthLayout from "@/layouts/AuthLayout";

export const Route = createFileRoute('/_auth')({
  validateSearch: (search) => ({
    redirect: (search.redirect as string) || '/',
  }),
  beforeLoad: async ({ context, search }) => {
    const isAuthenticated = await context.auth.isAuthenticated();
    if( isAuthenticated ) {
      throw redirect({ to: search.redirect })
    }
  },
  component: AuthLayout,
});
