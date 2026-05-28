import {Card, Col, Flex, Row} from "antd";
import type {ReactNode} from "react";
import styles from './authcard.module.css';
// import LocaleSwitcher from "@/components/LocaleSwitcher";
import {ArrowLeftOutlined} from "@ant-design/icons";
import { Link } from "@tanstack/react-router";

export default function AuthCard({title, backUrl, children}:{
  title?: string|ReactNode,
  backUrl?: string,
  children: ReactNode,
}) {

  return (
    <Row align='middle' justify='center'>
      <Col xs={24} sm={18} md={14} lg={10} xl={8} xxl={6}>
        <Card className={styles.authCard}>
          <Flex justify='space-between' align='center' className={styles.toolbar}>
            { backUrl ? (
              <Link to={backUrl}><ArrowLeftOutlined /></Link>
            ):(<div>&nbsp;</div>)}
            {/*<LocaleSwitcher />*/}
          </Flex>
          <Row gutter={[16, 16]}>
            <Col span={24} style={{ textAlign: 'center' }}>
              Logo and description
            </Col>
            { title && (
              <Col span={24} style={{ textAlign: 'center' }}>
                {title}
              </Col>
            )}
            <Col span={24}>
              {children}
            </Col>
          </Row>
        </Card>
      </Col>
    </Row>
  );
}