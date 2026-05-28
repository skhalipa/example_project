import {ConfigProvider, Flex, Layout, Space, Typography} from "antd";
import {AppLayoutConfig} from "@/configs/applayout.config.ts";
import useIsMobile from "@/hooks/useIsMobile.ts";
import useThemeConfig from "@/hooks/useThemeConfig";
import styles from "./styles.module.scss";

export function AppFooter({isNavSideCollapsed}:{
  isNavSideCollapsed: boolean,
}) {

  const isMobile = useIsMobile();
  const {themeConfig} = useThemeConfig();

  const getPaddingLeft = () => {
    if( isMobile ) {
      return 0;
    }

    switch (themeConfig.navMode) {
      case 'side':
        return isNavSideCollapsed
          ? AppLayoutConfig.navSide.collapsed
          : AppLayoutConfig.navSide.expanded;

      default:
        return 0;
    }
  }

  return (
    <ConfigProvider theme={{
      components: {
        Layout: {
          footerPadding: 0,
        }
      }
    }}>
      <Layout.Footer className={styles.AppFooter} style={{
        height: AppLayoutConfig.appFooter.height,
        minHeight: AppLayoutConfig.appFooter.height,
        maxHeight: AppLayoutConfig.appFooter.height,
        paddingLeft: `${getPaddingLeft()}px`,
      }}>
        <Flex vertical>
          <Typography.Text>&copy;AppName {`${new Date().getFullYear()}`}. All rights reserved.</Typography.Text>
          <Space>
            <Typography.Link>terms</Typography.Link>
            <Typography.Link>privacy</Typography.Link>
            <Typography.Link>cookies</Typography.Link>
          </Space>
        </Flex>

      </Layout.Footer>
    </ConfigProvider>
  );
}