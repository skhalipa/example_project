import type {UserRole} from "@/api/user.api.ts";
import {Tag} from "antd";
import {GiSpy} from "react-icons/gi";
import {FaUserGraduate, FaUserSecret} from "react-icons/fa";
import {GrUserManager} from "react-icons/gr";
import {QuestionOutlined} from "@ant-design/icons";

export default function UserRoleTag({role}: {
  role: UserRole
}) {

  switch (role) {
    case 'developer':
      return <Tag color='green' icon={<GiSpy/>}>{role}</Tag>;
    case 'administrator':
      return <Tag color='green' icon={<FaUserSecret/>}>{role}</Tag>;
    case 'employee':
      return <Tag color='gold' icon={<FaUserGraduate/>}>{role}</Tag>;
    case 'client':
      return <Tag color='volcano' icon={<GrUserManager/>}>{role}</Tag>;
    default:
      return <Tag color='error' icon={<QuestionOutlined/>}>{role}</Tag>;
  }
}