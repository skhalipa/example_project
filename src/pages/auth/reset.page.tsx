import {Row, Col, Input, Button} from "antd";
import {useState} from "react";
import {BarcodeOutlined} from "@ant-design/icons";
import {useTranslation} from "react-i18next";
import AuthCard from "@/components/AuthCard";

const INPUT_CODE_MAX_LENGTH = 26;
const INPUT_PASSWORD_MAX_LENGTH = 255;

export default function ResetPage() {

  const {t} = useTranslation('auth.reset');
  const [code, setCode] = useState<string|undefined>(undefined);
  const [password, setPassword] = useState<string|undefined>(undefined);
  const [confirm, setConfirm] = useState<string|undefined>(undefined);

  function onSubmit() {

  }

  return (
    <AuthCard backUrl='/auth/login' title={t('card.description')}>
      <Row gutter={[16,16]}>
        <Col span={24}>
          <Input
            size='large'
            placeholder={t('input.code.placeholder')}
            maxLength={INPUT_CODE_MAX_LENGTH}
            suffix={<BarcodeOutlined/>}
            value={code}
            variant='filled'
            onChange={e=>setCode(e.target.value)}
          />
        </Col>
        <Col span={24}>
          <Input.Password
            size='large'
            placeholder={t('input.password.placeholder')}
            maxLength={INPUT_PASSWORD_MAX_LENGTH}
            value={password}
            variant='filled'
            onChange={e=>setPassword(e.target.value)}
          />
        </Col>
        <Col span={24}>
          <Input.Password
            size='large'
            placeholder={t('input.confirm.placeholder')}
            maxLength={INPUT_PASSWORD_MAX_LENGTH}
            value={confirm}
            variant='filled'
            onChange={e=>setConfirm(e.target.value)}
          />
        </Col>

        <Col span={24}>
          <Button size='large' type='primary' block onClick={onSubmit}>
            {t('button.reset')}
          </Button>
        </Col>
      </Row>
    </AuthCard>
  );
}
