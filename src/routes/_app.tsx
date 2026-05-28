import {createFileRoute, redirect} from '@tanstack/react-router'
import AppLayout from "@/layouts/AppLayout";

export const Route = createFileRoute('/_app')({
  beforeLoad: async ({ context, location}) => {
    const isAuthenticated = await context.auth.isAuthenticated();
    if( !isAuthenticated ) {
      throw redirect({
        to: '/auth/login',
        search: {
          redirect: location.href,
        },
      });
    }
  },
  component: AppLayout,
});
