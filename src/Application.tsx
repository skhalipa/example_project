import {useAuth} from "@/hooks/useAuth.ts";
import { routeTree } from './routeTree.gen';
import {createRouter, RouterProvider} from '@tanstack/react-router';
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";

// Create a new router instance
const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
  scrollRestoration: true,
  defaultNotFoundComponent: () => <>NOT FOUND - main.tsx</>,
  defaultErrorComponent: () => <>Error - main.ts</>,
  defaultPendingComponent: () => <>Loading -  - main.ts</>,
  context: {
    auth: undefined!
  }
});

// Register the router instance for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // TODO: QueryClient default options,
    }
  }
});

function InnerApp() {
  const auth = useAuth();
  return (
      <RouterProvider router={router} context={{ auth: auth }} />
  );
}

export default function Application() {
  return (
    <QueryClientProvider client={queryClient}>
        <InnerApp />
    </QueryClientProvider>
  )
}

