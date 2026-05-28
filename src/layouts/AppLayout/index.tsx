import {Flex, Layout} from "antd";
import {NavHeader} from "@/components/layout-components/NavHeader";
import useThemeConfig from "@/hooks/useThemeConfig";
import useIsMobile from "@/hooks/useIsMobile.ts";
import {NavTop} from "@/components/layout-components/NavTop";
import {useState} from "react";
import styles from "./styles.module.scss";
import {NavSide} from "@/components/layout-components/NavSide";
import {AppLayoutConfig} from "@/configs/applayout.config.ts";
import {AppFooter} from "@/components/layout-components/AppFooter";
import {NavMobile} from "@/components/layout-components/NavMobile";
import {AppContent} from "@/components/layout-components/AppContent";
import {Outlet} from "@tanstack/react-router";
import {App} from "antd";

export default function AppLayout() {

  const {themeConfig} = useThemeConfig();
  const isMobile = useIsMobile();
  const [collapsed, setCollapsed] = useState<boolean>(false);

  return (
    <App>
      <Layout className={styles.AppLayout}>
        <NavHeader navSideCollapsed={collapsed} onNavSideCollapse={(value) => setCollapsed(value)}/>
        {(themeConfig.navMode === 'top' && !isMobile) ? <NavTop /> : null}
        <Layout className={styles.AppLayoutContainer} style={{ marginTop: `${themeConfig.navMode === 'top' ? 0 : AppLayoutConfig.navHeader.height}px`}}>
          {(themeConfig.navMode === 'side' && !isMobile) ? <NavSide collapsed={collapsed}/> : null}
          <Flex vertical style={{ width: '100%' }}>
            <AppContent isNavSideCollapsed={collapsed} children={<Outlet/>}/>
            {(!isMobile) ? <AppFooter isNavSideCollapsed={collapsed}/> : <NavMobile />}
          </Flex>
        </Layout>
      </Layout>
    </App>
  );
};