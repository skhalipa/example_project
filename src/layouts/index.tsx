import {TanStackRouterDevtools} from "@tanstack/react-router-devtools";
import {Outlet} from "@tanstack/react-router";
import useThemeConfig from "@/hooks/useThemeConfig";
import {ConfigProvider} from "antd";
import {Themes} from "@/themes";
import {ReactQueryDevtools} from "@tanstack/react-query-devtools";
import useIsMobile from "@/hooks/useIsMobile.ts";

export default function RootLayout() {
  const {themeConfig} = useThemeConfig();
  const isMobile = useIsMobile();

  return (
    <ConfigProvider theme={themeConfig.themeMode === 'dark' ? Themes.dark : Themes.light}>
      <Outlet />

      { !isMobile && (
        <>
          <ReactQueryDevtools initialIsOpen={false} />
          <TanStackRouterDevtools />
        </>
      )}
    </ConfigProvider>
  )
}