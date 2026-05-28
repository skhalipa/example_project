import {Col, Layout, Menu, Row} from "antd";
import {useNavigate} from "@tanstack/react-router";

export default function HomeLayout() {
  const navigate = useNavigate();

  return (
    <>
      <Layout.Header>
        <Row>
          <Col span={24} style={{ textAlign: 'right'}}>
            <Menu mode='horizontal' style={{ textAlign: 'right'}} items={[
              { key: 'intercoms', label: 'Intercoms', onClick: ()=>navigate({ to: '/intercoms' }) },
              { key: 'cameras', label: 'Cameras', onClick: ()=>navigate({ to: '/cameras' }) },
              { key: 'barriers', label: 'Barriers', onClick: ()=>navigate({ to: '/barriers' }) },
              { key: 'register', label: 'Register', onClick: ()=>navigate({ to: '/auth/register' }) },
              { key: 'login', label: 'Login', onClick: ()=>navigate({ to: '/auth/login' }) }
            ]} />
          </Col>
        </Row>
      </Layout.Header>
    </>
  );
}

