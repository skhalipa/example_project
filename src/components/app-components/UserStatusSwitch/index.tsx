import {Switch} from "antd";
import {UserStatuses} from "@/api/user.api.ts";

export default function UserStatusSwitch() {

  return (
    <Switch
      checkedChildren={UserStatuses[0]}
      unCheckedChildren={UserStatuses[1]}
      defaultChecked
    />
  )
}