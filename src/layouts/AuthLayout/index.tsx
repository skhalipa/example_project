import {Outlet} from "@tanstack/react-router";
import {Layout} from "antd";
import styles from './styles.module.scss';

export default function AuthLayout() {

  return (
    <Layout className={styles.authLayout}>
        <Outlet/>
    </Layout>
  );
}
