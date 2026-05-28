import {Button, Col, Input, Row} from "antd";
import {useState} from "react";
import {BarcodeOutlined} from "@ant-design/icons";
import {useTranslation} from "react-i18next";
import AuthCard from "@/components/AuthCard";

const INPUT_EMAIL_MAX_LENGTH = 255;

export default function ConfirmPage() {
  const {t} = useTranslation('auth.confirm');
  const [code, setCode] = useState<string|undefined>(undefined);

  function onSubmit() {

  }

  return (
    <AuthCard backUrl='/auth/login' title={t('card.description')}>
      <Row gutter={[16,16]}>
        <Col span={24}>
          <Input
            size='large'
            placeholder={t('input.code.placeholder')}
            maxLength={INPUT_EMAIL_MAX_LENGTH}
            suffix={<BarcodeOutlined/>}
            value={code}
            variant='filled'
            onChange={e=>setCode(e.target.value)}
          />
        </Col>
        <Col span={24}>
          <Button size='large' type='primary' block onClick={onSubmit}>
            {t('button.confirm')}
          </Button>
        </Col>
      </Row>
    </AuthCard>
  );
}
