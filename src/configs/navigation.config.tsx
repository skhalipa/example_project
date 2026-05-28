import { GrLocation } from "react-icons/gr";
import { MdOutlineFactory } from "react-icons/md";
import { TbHeartRateMonitor } from "react-icons/tb";
import { BsMotherboard } from "react-icons/bs";
import { PiUsersBold } from "react-icons/pi";
import { FaNetworkWired } from "react-icons/fa";
import { GoLog } from "react-icons/go";
import { GrSystem } from "react-icons/gr";
import * as React from "react";
import BarrierIcon from "@/components/icon-components/BarrierIcon.tsx";
import CameraIcon from "@/components/icon-components/CameraIcon.tsx";
import IntercomIcon from "@/components/icon-components/IntercomIcon.tsx";
import { IoArchiveOutline } from "react-icons/io5";

import type {UserRole} from "@/api/user.api.ts";

export type Navigation = {
  key: React.Key,
  label: React.ReactNode,
  icon?: React.ReactNode,
  roles: UserRole[],
  url?: string,
  mobile?: boolean,
  children?: Navigation[],
}

export const NavigationConfig: Navigation[] = [
  {
    key: 'intercoms',
    label: 'intercoms',
    icon: <IntercomIcon/>,
    roles: ['developer', 'administrator', 'employee', 'client'],
    mobile: true,
    url: '/intercoms'
  },
  {
    key: 'cameras',
    label: 'cameras',
    icon: <CameraIcon/>,
    roles: ['developer', 'administrator', 'employee', 'client'],
    mobile: true,
    url: '/cameras'
  },
  {
    key: 'barriers',
    label: 'barriers',
    icon: <BarrierIcon/>,
    roles: ['developer', 'administrator', 'employee', 'client'],
    mobile: true,
    url: '/barriers'
  },
  {
    key: 'archive',
    label: 'archive',
    icon: <IoArchiveOutline/>,
    roles: ['developer', 'administrator', 'employee', 'client'],
    mobile: true,
    url: '/archive'
  },
  {
    key: 'system',
    label: 'system',
    icon: <GrSystem/>,
    roles: ['developer', 'administrator', 'employee'],
    children: [
      {
        key: 'monitoring',
        label: 'monitoring',
        icon: <TbHeartRateMonitor/>,
        roles: ['developer', 'administrator', 'employee'],
        url: '/system/monitoring'
      },
      {
        key: 'locations',
        label: 'locations',
        icon: <GrLocation/>,
        roles: ['developer', 'administrator', 'employee'],
        url: '/system/locations'
      },
      {
        key: 'factories',
        label: 'factories',
        icon: <MdOutlineFactory/>,
        roles: ['developer', 'administrator', 'employee'],
        url: '/system/factories'
      },
      {
        key: 'devices',
        label: 'devices',
        icon: <BsMotherboard/>,
        roles: ['developer', 'administrator', 'employee'],
        url: '/system/devices'
      },
      {
        key: 'dhcp',
        label: 'dhcp',
        icon: <FaNetworkWired/>,
        roles: ['developer', 'administrator', 'employee'],
        url: '/system/dhcp'
      },
      {
        key: 'users',
        label: 'users',
        icon: <PiUsersBold/>,
        roles: ['developer', 'administrator', 'employee'],
        url: '/system/users'
      },
      {
        key: 'logs',
        label: 'logs',
        icon: <GoLog/>,
        roles: ['developer', 'administrator', 'employee'],
        url: '/system/logs'
      }
    ]
  },
];

