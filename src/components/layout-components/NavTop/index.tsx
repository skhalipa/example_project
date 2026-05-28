import {ConfigProvider, Layout, Menu} from "antd";
import {AppLayoutConfig} from "@/configs/applayout.config.ts";
import styles from "./styles.module.scss";
import {useNavigate} from "@tanstack/react-router";

export function NavTop(){

  const navigate = useNavigate();

  return (
    <ConfigProvider theme={{
      components: {
        Layout: {
          headerHeight: AppLayoutConfig.navTop.height,
        }
      }
    }}>
      <Layout.Header className={styles.NavTop} style={{ marginTop: AppLayoutConfig.navHeader.height }}>
        <Menu mode='horizontal' items={[
          { key: '1', label: 'File', children: [
            {key: '11', label: 'New'},
            {key: '12', label: 'Create'},
            {type: 'divider'},
            {key: '13', label: 'Exit'},
          ]},
          { key: '2', label: 'Edit', children: [
            {key: '21', label: 'Undo' },
            {key: '22', label: 'Redo' },
            {key: '23', label: 'Cut' },
            {key: '24', label: 'Copy' },
            {key: '25', label: 'Paste' },
          ]},
          { key: '3', label: 'View', children: []},
          { key: '4', label: 'History', children: []},
          { key: '5', label: 'Bookmarks', children: []},
          { key: '6', label: 'Profiles', children: []},
          { key: '7', label: 'Tab', children: []},
          { key: '8', label: 'Window', children: []},
          { key: '9', label: 'Help', children: [
              { key: '91', label: 'Intercoms', onClick: ()=>navigate({ to: '/intercoms'}) },
              { key: '92', label: 'Cameras', onClick: ()=>navigate({ to: '/cameras'}) },
              { key: '93', label: 'Barriers', onClick: ()=>navigate({ to: '/barriers'}) },
            ]},
        ]}/>
      </Layout.Header>
    </ConfigProvider>
  )
}