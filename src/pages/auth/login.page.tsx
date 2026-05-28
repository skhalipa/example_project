import {Button, Row, Col, Input, Flex, Checkbox, Popover} from "antd";
import {MailOutlined, QuestionCircleTwoTone} from "@ant-design/icons";
import {useState} from "react";
import {AuthConfig} from "@/configs/auth.config.ts";
import {useTranslation} from "react-i18next";
import {getRouteApi, Link, useRouter} from "@tanstack/react-router";
import AuthCard from "@/components/AuthCard";
import {Validator} from "@/validator.ts";
import useAuthLogin from "@/api/auth/auth.login.ts";


const INPUT_EMAIL_MAX_LENGTH = 255;
const INPUT_PASSWORD_MAX_LENGTH = 255;

const routeApi = getRouteApi('/_auth');

export default function LoginPage() {
  const {t} = useTranslation('auth.login');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [remember, setRemember] = useState<boolean>(false);

  const route = useRouter();
  const search = routeApi.useSearch();
  const navigate = routeApi.useNavigate();
  const authLoginApi = useAuthLogin();

  // Validation
  const isValid = Validator.isValidEmail(email) && password && password.length > 0;

  async function onButtonLogin() {
    authLoginApi.mutate({ email, password}, {
      onSuccess: (data) => {
        console.log('has Data', data);
        if( data.id && data.auth_token ) {
          if( !data.email_verified_at ) {
            navigate({ to: '/auth/confirm', search: search });
          }

          localStorage.setItem(AuthConfig.localStorageTokenKey, data.auth_token);
          route.invalidate();
        }
      },
      onError: (error) => {
        console.log('has Error', error);
      }
    })
  }

  return (
    <AuthCard title={
      AuthConfig.enableRegistration && (
        <Col span={24} style={{ textAlign: 'center' }}>
          <span>{t('card.description')}</span>&nbsp;
          <Link to='/auth/register'>{t('link.register')}</Link>
        </Col>
      )
    }>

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
          <Flex wrap='nowrap' justify='space-between' align='center'>
            <div style={{textAlign: 'left' }}>
              <Checkbox
                checked={remember}
                onChange={e => setRemember(e.target.checked)}
                value={remember}
              >
                {t('checkbox.rememberMe')}
              </Checkbox>
              <Popover
                title={t('checkbox.rememberMe')}
                content={<p style={{ maxWidth: 300 }}>{t('popover.rememberMe')}</p>}
                trigger="click"
              >
                <QuestionCircleTwoTone/>
              </Popover>
            </div>
            <div style={{textAlign: 'right'}}>
              <Link to='/auth/recovery'>{t('link.recovery')}</Link>
            </div>
          </Flex>
        </Col>
        <Col span={24}>
          <Button
            onClick={onButtonLogin}
            disabled={!isValid}
            size='large'
            type='primary'
            block
          >
            {t('button.login')}
          </Button>
        </Col>
      </Row>
    </AuthCard>
  );
}
