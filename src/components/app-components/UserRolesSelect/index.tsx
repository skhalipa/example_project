import {Select, type SelectProps} from "antd";
import {UserRoles} from "@/api/user.api.ts";

export default function UserRolesSelect() {

  const options: SelectProps['options'] = UserRoles.map(item=>{
    return {
      label: item,
      value: item,
    }
  });

  return (
    <Select
      options={options}
      style={{ width: '100%' }}
    />
  );
}