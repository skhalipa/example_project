import {
  type TabsProps,
  Flex,
  Typography,
  Tabs,
  Dropdown,
  Button,
  ConfigProvider,
  Space, type MenuProps, Row
} from "antd";
import type {ReactNode} from "react";
import useIsMobile from "@/hooks/useIsMobile.ts";
import {HiOutlineMenu} from "react-icons/hi";
import styles from "./styles.module.scss";
import type {BaseButtonProps} from "antd/es/button/button";

interface ToolbarButtonProps extends BaseButtonProps {
  onClick: () => void,
  label: string|ReactNode,
}

export default function PageHeader({title, description, icon, menuItems, tab}:{
  title: string,
  description?: string,
  icon?: ReactNode,
  menuItems?: ToolbarButtonProps[],
  tab?: TabsProps,
}) {

  const isMobile = useIsMobile();

  const HeaderTitle = () => {
    return (
      <Flex justify='space-between' align='center' gap={10}>
        <div style={{fontSize: 32}}>{icon}</div>
        <Flex vertical>
          <Typography.Title level={4}>{title}</Typography.Title>
          <Typography.Paragraph>{description}</Typography.Paragraph>
        </Flex>
      </Flex>
    );
  };

  const HeaderMenu = () => {
    if( isMobile && menuItems) {
      const items: MenuProps['items'] = menuItems.map( (item, index) => {
        return {
          key: `headerMenuItem-${index}`,
          children: undefined,
          icon: item.icon,
          label: item.label,
          disabled: item.disabled,
          danger: item.danger,
          onClick: item.onClick,
        }
      });

      return (
        <Row justify='end'>
          <Dropdown trigger={['click']} menu={{items}}>
            <Button icon={<HiOutlineMenu/>}/>
          </Dropdown>
        </Row>
      );
    } else if(menuItems ) {
      const items: ReactNode[] = menuItems?.map( (item, index) => {
        return <Button
          key={`headerMenuItem-${index}`}
          icon={item.icon}
          disabled={item.disabled}
          danger={item.danger}
          type={item.type}
          onClick={item.onClick}
        />
      });

      return (
        <Space.Compact>
          { items }
        </Space.Compact>
      )
    }
  };

  const HeaderTab = () => {
    return (
      <ConfigProvider theme={{
        components: {
          Tabs: {
            horizontalMargin: '0',
          }
        }
      }}>
        <Tabs type='card' size={isMobile ? 'small' : 'middle' } {...tab}/>
      </ConfigProvider>
    );
  };

  return (
    <div style={{ width: '100%'}}>
      <Flex vertical justify='start' className={styles.pageHeader}>
        <Flex justify='space-between' align='center'>
          <HeaderTitle/>
          { menuItems && (<HeaderMenu />)}
        </Flex>
        { tab && (<HeaderTab/>)}
      </Flex>
    </div>
  );
}