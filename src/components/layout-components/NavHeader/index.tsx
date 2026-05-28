import {ConfigProvider, Flex, Layout, Space} from "antd";
import {AppLayoutConfig} from "@/configs/applayout.config.ts";
import {Logo} from "@/components/layout-components/Logo";
import {NavLanguage} from "@/components/layout-components/NavLanguage";
import {NavNatification} from "@/components/layout-components/NavNatification";
import {NavTheme} from "@/components/layout-components/NavTheme";
import {NavProfile} from "@/components/layout-components/NavProfile";
import styles from "./styles.module.scss";
import {MenuFoldOutlined, MenuUnfoldOutlined} from "@ant-design/icons";
import useIsMobile from "@/hooks/useIsMobile.ts";
import useThemeConfig from "@/hooks/useThemeConfig";


export function NavHeader({navSideCollapsed, onNavSideCollapse}:{
  navSideCollapsed: boolean,
  onNavSideCollapse: (collapsed: boolean) => void
}) {

  const isMobile = useIsMobile();
  const {themeConfig} = useThemeConfig();

  return (
    <ConfigProvider theme={{
      components: {
        Layout: {
          headerHeight: AppLayoutConfig.navHeader.height,
        }
      }
    }}>
      <Layout.Header className={styles.NavHeader}>
        <Flex justify='start' >
          <Logo navSideCollapsed={navSideCollapsed}/>
          <Flex justify='space-between' className={styles.NavHeaderContainer}>
            { !isMobile && themeConfig.navMode === 'side' ? (
              <>
                {
                  navSideCollapsed
                    ? <MenuUnfoldOutlined onClick={()=>onNavSideCollapse(false)}/>
                    : <MenuFoldOutlined onClick={() => onNavSideCollapse(true)}/>
                }
              </>
            ) : (
              <span>&nbsp;</span>
            )}
            <Space className={styles.NavHeaderContainerIcon} size='middle'>
              <NavLanguage/>
              <NavNatification/>
              <NavTheme/>
              <NavProfile/>
            </Space>
          </Flex>
        </Flex>
      </Layout.Header>
    </ConfigProvider>
  );
}
