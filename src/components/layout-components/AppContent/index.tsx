import {Layout} from "antd";
import type {ReactNode} from "react";
import styles from "./styles.module.scss";
import useIsMobile from "@/hooks/useIsMobile.ts";
import {AppLayoutConfig} from "@/configs/applayout.config.ts";
import useThemeConfig from "@/hooks/useThemeConfig";

export function AppContent({children, isNavSideCollapsed}:{
  children: ReactNode,
  isNavSideCollapsed: boolean
}) {

  const isMobile = useIsMobile();
  const {themeConfig} = useThemeConfig();

  const getContentMarginTop = (): number => {
    switch (themeConfig.navMode ) {
      case 'top':
        return isMobile
          ? AppLayoutConfig.navHeader.height
          : AppLayoutConfig.navHeader.height + AppLayoutConfig.navTop.height;
      default:
        return AppLayoutConfig.navHeader.height;
    }
  };

  const getContentHeight = (): number => {
    if( isMobile ) {
      return AppLayoutConfig.navHeader.height + AppLayoutConfig.navMobile.height;
    } else {

      switch (themeConfig.navMode) {
        case 'top':
          return AppLayoutConfig.navHeader.height + AppLayoutConfig.navTop.height + AppLayoutConfig.appFooter.height;
        default:
          return AppLayoutConfig.navHeader.height + AppLayoutConfig.appFooter.height;
      }
    }
  };

  const getPaddingLeft = () => {
    if( isMobile ) {
      return 0;
    }

    switch (themeConfig.navMode) {
      case 'top':
        return 0;
      default:
        return isNavSideCollapsed
          ? AppLayoutConfig.navSide.collapsed
          : AppLayoutConfig.navSide.expanded;
    }

  }

  return (
    <Layout.Content className={styles.AppContent} style={{
      top: `${getContentMarginTop()}px`,
      height: `calc(100vh - ${getContentHeight()}px)`,
      minHeight: `calc(100vh - ${getContentHeight()}px)`,
      maxHeight: `calc(100vh - ${getContentHeight()}px)`,
      paddingLeft: `${getPaddingLeft()}px`,
    }}>
      <div className={styles.AppContentPage} style={{ padding: AppLayoutConfig.appContent.padding}}>
        {children}
      </div>
    </Layout.Content>
  );
}