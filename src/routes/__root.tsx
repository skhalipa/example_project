
import RootLayout from "@/layouts";
import {/**createRootRoute,*/ createRootRouteWithContext} from "@tanstack/react-router";
import type {AuthContext} from "@/hooks/useAuth.ts";

type RootRouterContext = {
  auth: AuthContext
}

export const Route = createRootRouteWithContext<RootRouterContext>()({
  component: RootLayout,
});

