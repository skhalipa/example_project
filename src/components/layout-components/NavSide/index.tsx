import {ConfigProvider, Layout, Menu} from "antd";
import {AppLayoutConfig} from "@/configs/applayout.config.ts";
import styles from "./styles.module.scss";
import {type Navigation, NavigationConfig} from "@/configs/navigation.config.tsx";

import {useNavigate} from "@tanstack/react-router";
import type {ItemType} from "antd/es/menu/interface";

  export function NavSide({collapsed}:{
  collapsed: boolean
}) {

  const navigate = useNavigate();

  function getMenuItems(items: Navigation[]): ItemType[] {
    const buffer: ItemType[] = [];
    for( let i=0; i < items.length; i++ ) {
      buffer.push({
        key: items[i].key,
        label: items[i].label,
        icon: items[i]?.icon,
        onClick: () => items[i].url ? navigate({ href: items[i].url }) : null,
        children: items[i].children && Array.isArray(items[i].children) ? getMenuItems(items[i].children as Navigation[]) : undefined
      });
    }

    return buffer;
  }

  const items = getMenuItems(NavigationConfig)

  return (
    <ConfigProvider theme={{
      components: {
        Menu: {
          activeBarBorderWidth: 0,
        }
      }
    }}>
      <Layout.Sider
        width={AppLayoutConfig.navSide.expanded}
        collapsedWidth={AppLayoutConfig.navSide.collapsed}
        className={styles.NavSide}
        style={{
          height: `calc(100vh - ${AppLayoutConfig.navHeader.height}px)`,
          minHeight: `calc(100vh - ${AppLayoutConfig.navHeader.height}px)`,
          maxHeight: `calc(100vh - ${AppLayoutConfig.navHeader.height}px)`,
      }}
        collapsed={collapsed}
      >
        <Menu mode='inline' items={items} />
      </Layout.Sider>
    </ConfigProvider>
  );
}