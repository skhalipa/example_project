import type {UserStatus} from "@/api/user.api.ts";
import {Tag} from "antd";
import {LockOutlined, UnlockOutlined} from "@ant-design/icons";

export default function UserStatusTag({status}:{
  status: UserStatus
}) {

  console.log('STATUS', status);

  switch (status) {
    case 'active':
      return <Tag color='green' icon={<UnlockOutlined/>} />
    default:
      return <Tag color='error' icon={<LockOutlined/>} />
  }
}