import {Row, Col, Input, Button} from "antd";
import {MailOutlined} from "@ant-design/icons";
import {useState} from "react";
import {useTranslation} from "react-i18next";
import AuthCard from "@/components/AuthCard";

const INPUT_EMAIL_MAX_LENGTH = 255;

export default function RecoveryPage() {

  const {t} = useTranslation('auth.recovery');
  const [email, setEmail] = useState<string|undefined>(undefined);

  function onSubmit() {

  }

  return (
    <AuthCard backUrl='/auth/login' title={t('card.description')}>
      <Row gutter={[16,16]}>
        <Col span={24}>
          <Input
            size='large'
            placeholder={t('input.email.placeholder')}
            maxLength={INPUT_EMAIL_MAX_LENGTH}
            suffix={<MailOutlined/>}
            value={email}
            variant='filled'
            onChange={e=>setEmail(e.target.value)}
          />
        </Col>
        <Col span={24}>
          <Button size='large' type='primary' block onClick={onSubmit}>
            {t('button.recovery')}
          </Button>
        </Col>
      </Row>
    </AuthCard>
  );
}
