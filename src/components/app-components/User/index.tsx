import {schemaUserRequestCreate, UserApi, type UserRequestCreate} from "@/api/user.api.ts";
import {useEffect, useState} from "react";
import EditDrawer from "@/components/pages-components/EditDrawer";
import {Col, Input, Row} from "antd";
import Label from "@/components/pages-components/Label";
import {MailOutlined} from "@ant-design/icons";
import UserRolesSelect from "@/components/app-components/UserRolesSelect";
import UserStatusSwitch from "@/components/app-components/UserStatusSwitch";

const initialState: UserRequestCreate = {
  last_name: '',
  first_name: '',
  middle_name: '',
  avatar: '',
  email: '',
  role: 'client',
  status: 'inactive'
};

export default function User({recordId, onSave, onClose, onHelp}:{
  recordId: number|undefined,
  onSave: (user: UserRequestCreate) => void,
  onClose: () => void,
  onHelp?: () => void,
}) {

  const [user, setUser] = useState<UserRequestCreate>(initialState);
  const {data, isFetching, isSuccess} = UserApi.useGetUser({ id: recordId });

  const isValid = false;

  useEffect(() => {
    if( isSuccess ) {
      setUser( prevState => ({
        ...prevState,
        ...data
      }))
    }
  }, [isSuccess, data]);

  return (
    <EditDrawer
      title={'User'}
      onOk={()=>onSave(user)}
      onClose={onClose}
      loading={false}
      cancelText={'cancel'}
      okText={'ok'}
      okButtonProps={{ disabled: !isValid }}
      onHelp={onHelp}
    >
      <Row gutter={[16,16]}>
        <Col span={24}>
          <Label
            title='Last name'
            disabled={isFetching}
            required
          />
          <Input
            value={user.last_name}
            onChange={e => setUser(prevState => ({...prevState, last_name: e.target.value}))}
            minLength={schemaUserRequestCreate.shape.last_name.minLength ? schemaUserRequestCreate.shape.last_name.minLength : undefined}
            maxLength={schemaUserRequestCreate.shape.last_name.maxLength ? schemaUserRequestCreate.shape.last_name.maxLength : undefined}
            disabled={isFetching}
            allowClear
            showCount
          />
        </Col>
        <Col span={24}>
          <Label
            title='First name'
            disabled={isFetching}
            required
          />
          <Input
            value={user.first_name}
            onChange={e => setUser(prevState => ({...prevState, first_name: e.target.value}))}
            minLength={schemaUserRequestCreate.shape.first_name.minLength ? schemaUserRequestCreate.shape.first_name.minLength : undefined}
            maxLength={schemaUserRequestCreate.shape.first_name.maxLength ? schemaUserRequestCreate.shape.first_name.maxLength : undefined}
            disabled={isFetching}
            allowClear
            showCount
          />
        </Col>
        <Col span={24}>
          <Label
            title='Middle name'
            disabled={isFetching}
          />
          <Input
            value={user.middle_name ? user.middle_name : undefined}
            onChange={e => setUser(prevState => ({...prevState, middle_name: e.target.value}))}
            minLength={schemaUserRequestCreate?.shape?.middle_name?.minLength ? schemaUserRequestCreate.shape.middle_name.minLength : undefined}
            maxLength={schemaUserRequestCreate.shape.middle_name.maxLength ? schemaUserRequestCreate.shape.middle_name.maxLength : undefined}
            disabled={isFetching}
            allowClear
            showCount
          />
        </Col>
        <Col span={24}>
          <Label
            title='Email'
            disabled={isFetching}
            required
          />
          <Input
            type='email'
            value={user.email}
            onChange={e => setUser(prevState => ({...prevState, email: e.target.value}))}
            minLength={schemaUserRequestCreate.shape.email.minLength ? schemaUserRequestCreate.shape.email.minLength : undefined}
            maxLength={schemaUserRequestCreate.shape.email.maxLength ? schemaUserRequestCreate.shape.email.maxLength : undefined}
            disabled={isFetching}
            prefix={<MailOutlined/>}
            allowClear
            showCount
          />
        </Col>
        <Col span={24}>
          <Label
            title='Role'
            disabled={isFetching}
            required
          />
          <UserRolesSelect />
        </Col>
        <Col span={24}>
          <UserStatusSwitch />
        </Col>
      </Row>
    </EditDrawer>
  );
}