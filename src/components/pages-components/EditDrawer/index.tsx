import {Button, type ButtonProps, Drawer, type DrawerProps, Space, Spin, Typography} from "antd";
import type {ReactNode} from "react";
import {LoadingOutlined, QuestionCircleOutlined, SaveOutlined} from "@ant-design/icons";

export default function EditDrawer({title, onOk, onClose, children, loading, cancelText='Cancel', okText='Ok', cancelButtonProps, okButtonProps, onHelp, drawerProps}:{
  title: ReactNode,
  onOk: () => void,
  onClose: () => void,
  children: ReactNode,
  loading: boolean,
  cancelText: string,
  okText: string,
  cancelButtonProps?: ButtonProps,
  okButtonProps?: ButtonProps,
  onHelp?: () => void,
  drawerProps?: DrawerProps
}) {

  const Extra = () => {
    return (
      <Space size={"middle"}>
        { loading && (
          <Spin
            spinning
            size='default'
            indicator={<LoadingOutlined  spin/>}
          />
        )}

        { onHelp && (
          <Typography.Link onClick={()=>onHelp}>
            <QuestionCircleOutlined />
          </Typography.Link>
        )}

      </Space>
    )
  }

  const Footer = () => {
    return (
      <Space>
        <Button
          onClick={onClose}
          {...cancelButtonProps}
        >
          {cancelText}
        </Button>
        <Button
          loading={loading}
          type='primary'
          icon={<SaveOutlined />}
          onClick={onOk}
          {...okButtonProps}
        >
          {okText}
        </Button>
      </Space>
    )
  };

  return (
    <Drawer
      open
      destroyOnHidden
      onClose={onClose}
      title={title}
      extra={<Extra/>}
      footer={<Footer/>}
      children={children}
      {...drawerProps}
    />
  )
}