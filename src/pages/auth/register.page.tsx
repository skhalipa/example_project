import { Row, Col, Input, Checkbox, Button } from "antd";
import {useState} from "react";
import {MailOutlined, UserOutlined} from "@ant-design/icons";
import {Link} from "@tanstack/react-router";
import {useTranslation} from "react-i18next";
import AuthCard from "@/components/AuthCard";

const INPUT_EMAIL_MAX_LENGTH = 255;
const INPUT_PASSWORD_MAX_LENGTH = 255;

export default function RegisterPage() {

  const {t} = useTranslation('auth.register');
  const [username, setUsername] = useState<string|undefined>(undefined);
  const [email, setEmail] = useState<string|undefined>(undefined);
  const [password, setPassword] = useState<string|undefined>(undefined);
  const [confirm, setConfirm] = useState<string|undefined>(undefined);
  const [agreement, setAgreement] = useState<boolean>(false);

  function onSubmit() {

  }

  return (
    <AuthCard backUrl='/auth/login' title={
      <>{t('card.description')} <Link to='/auth/login'>{t('link.login')}</Link></>
    }>
      <Row gutter={[16,16]}>
        <Col span={24}>
          <Input
            size='large'
            placeholder={t('input.username.placeholder')}
            maxLength={INPUT_EMAIL_MAX_LENGTH}
            suffix={<UserOutlined/>}
            value={username}
            variant='filled'
            onChange={e=>setUsername(e.target.value)}
          />
        </Col>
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
          <Checkbox
            checked={agreement}
            onChange={e => setAgreement(e.target.checked)}
            style={{ overflowWrap: 'anywhere' }}
          >
            {t('checkbox.agreement')}&nbsp;
            <Link to='/legal/terms'>{t('link.terms')}</Link>,&nbsp;
            <Link to='/legal/privacy'>{t('link.privacy')}</Link>,&nbsp;<span>{t('span.andAlso')}</span>&nbsp;
            <Link to='/legal/cookie'>{t('link.cookies')}</Link>.
          </Checkbox>
        </Col>

        <Col span={24}>
          <Button size='large' type='primary' block onClick={onSubmit}>
            {t('button.register')}
          </Button>
        </Col>
      </Row>
    </AuthCard>
  );
}
