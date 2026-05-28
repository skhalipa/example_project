import {ConfigProvider, Layout, Space} from "antd";
import {AppLayoutConfig} from "@/configs/applayout.config.ts";
import styles from "./styles.module.scss";
import {NavigationConfig} from "@/configs/navigation.config.tsx";
import {useNavigate} from "@tanstack/react-router";

export function NavMobile() {

  const navigate = useNavigate();

  return (
    <ConfigProvider theme={{
      components: {
        Layout: {
          footerPadding: 0,
        }
      }
    }}>
      <Layout.Footer className={styles.AppMobile} style={{
        height: AppLayoutConfig.navMobile.height,
        minHeight: AppLayoutConfig.navMobile.height,
        maxHeight: AppLayoutConfig.navMobile.height,
      }}>
        <Space size='middle' className={styles.AppMobilePanel}>

          {
            NavigationConfig.map( item => {
              if( item.mobile ) {
                return (
                  <div className={styles.AppMobilePanelItem} onClick={()=>navigate({ href: item.url})}>
                    <div className={styles.AppMobilePanelItemIcon}>{item.icon}</div>
                    <div className={styles.AppMobilePanelItemText}>{item.label}</div>
                  </div>
                );
              }
              return null;
            })
          }

          {/*<div className={styles.AppMobilePanelItem}>*/}
          {/*  <UserOutlined className={styles.AppMobilePanelItemIcon}/>*/}
          {/*  <p className={styles.AppMobilePanelItemText}>Hello</p>*/}
          {/*</div>*/}

          {/*<div className={styles.AppMobilePanelItem}>*/}
          {/*  <GlobalOutlined className={styles.AppMobilePanelItemIcon}/>*/}
          {/*  <p className={styles.AppMobilePanelItemText}>Hello</p>*/}
          {/*</div>*/}

          {/*<div className={styles.AppMobilePanelItem}>*/}
          {/*  <CalendarOutlined className={styles.AppMobilePanelItemIcon}/>*/}
          {/*  <p className={styles.AppMobilePanelItemText}>Hello</p>*/}
          {/*</div>*/}

          {/*<div className={styles.AppMobilePanelItem}>*/}
          {/*  <DeleteOutlined className={styles.AppMobilePanelItemIcon}/>*/}
          {/*  <p className={styles.AppMobilePanelItemText}>Hello</p>*/}
          {/*</div>*/}

          {/*<div className={styles.AppMobilePanelItem}>*/}
          {/*  <BellOutlined className={styles.AppMobilePanelItemIcon}/>*/}
          {/*  <p className={styles.AppMobilePanelItemText}>Hello</p>*/}
          {/*</div>*/}
        </Space>
      </Layout.Footer>
    </ConfigProvider>
  )
}