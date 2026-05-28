import {Button, Col, Flex, Row} from "antd";
import {useTranslation} from "react-i18next";
import AuthCard from "@/components/AuthCard";

export default function LogoutPage() {

  const {t} = useTranslation('auth.logout');

  function onSubmit() {

  }

  return (
    <AuthCard title={t('card.description')}>
      <Row gutter={[16,16]}>
        <Col span={24}>
          <Flex align='center' justify='space-around'>
            <Button block size='large' type='default' onClick={onSubmit} style={{ marginRight: '1rem'}}>
              {t('button.cancel')}
            </Button>
            <Button block size='large' type='primary' onClick={onSubmit}>
              {t('button.logout')}
            </Button>
          </Flex>
        </Col>
      </Row>
    </AuthCard>
  );
}
