import {AppLayoutConfig} from "@/configs/applayout.config.ts";
import useIsMobile from "@/hooks/useIsMobile.ts";
import useThemeConfig from "@/hooks/useThemeConfig";
import styles from "./styles.module.scss";

export function Logo({navSideCollapsed}:{
  navSideCollapsed: boolean
}) {
  const isMobile = useIsMobile();
  const {themeConfig} = useThemeConfig();

  const getLogoWidth = (): string => {
    if( isMobile ) {
      return AppLayoutConfig.navHeader.height+'px';
    }

    if( themeConfig.navMode === 'side' && navSideCollapsed ) {
      return AppLayoutConfig.navSide.collapsed + 'px';
    }

    return AppLayoutConfig.navSide.expanded + 'px';
  };

  return (
    <div className={styles.Logo} style={{
      width: `${getLogoWidth()}`,
      minWidth: `${getLogoWidth()}`,
      maxWidth: `${getLogoWidth()}`,
      height: `${AppLayoutConfig.navHeader.height}px`,
      maxHeight: `${AppLayoutConfig.navHeader.height}px`,
      minHeight: `${AppLayoutConfig.navHeader.height}px`,
      lineHeight: `${AppLayoutConfig.navHeader.height}px`,
    }}>
      Logo
    </div>
  );
}