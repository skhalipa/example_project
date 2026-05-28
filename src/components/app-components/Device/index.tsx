import {DeviceApi, type DeviceRequestCreate} from "@/api/device.api.ts";
import {useState} from "react";
import EditDrawer from "@/components/pages-components/EditDrawer";
import {Col, Row} from "antd";
import {MdOutlineFactory} from "react-icons/md";
import Label from "@/components/pages-components/Label";
import FactoryAutoComplete from "@/components/app-components/FactoryAutoComplete";
import LocationAutoComplete from "@/components/app-components/LocationAutoComplete";
import InputIP from "@/components/app-components/InputIP";

const initialState: DeviceRequestCreate = {

};

export default function Device({recordId, onSave, onClose, onHelp}:{
  recordId: number | undefined,
  onSave: (device: DeviceRequestCreate) => void,
  onClose: () => void,
  onHelp?: () => void,
}) {

  const [device, setDevice] = useState<DeviceRequestCreate>(initialState);
  const {data, isFetching, } = DeviceApi.useGetDevice({ id: recordId });
  const isValid = false;

  return (
    <EditDrawer
      title={'Location'}
      onOk={()=>onSave(device)}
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
            title='Производитель'
            icon={<MdOutlineFactory/>}
            disabled={isFetching}
            required
          />
          <FactoryAutoComplete
            onChange={()=>console.log('onChange')}
            disabled={false}
          />
        </Col>
        <Col span={24}>
          <Label
            title='Модель'
            icon={<MdOutlineFactory/>}
            disabled={isFetching}
            required
          />
        </Col>
        <Col span={24}>
          <Label
            title='Адрес'
            icon={<MdOutlineFactory/>}
            disabled={isFetching}
            required
          />
          <LocationAutoComplete
            parent={undefined}
            onChange={()=>console.log('onChange')}
            disabled={false}
          />
        </Col>
        <Col span={24}>
          <Label
            title='IP Адрес'
            icon={<MdOutlineFactory/>}
            disabled={isFetching}
            required
          />
          <InputIP />
        </Col>
      </Row>
    </EditDrawer>
  );
}