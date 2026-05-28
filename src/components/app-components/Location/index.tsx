import EditDrawer from "@/components/pages-components/EditDrawer";
import {useEffect, useState} from "react";
import {Col, Input, InputNumber, Row} from "antd";
import {MdOutlineFactory} from "react-icons/md";
import Label from "@/components/pages-components/Label";
import LocationAutoComplete from "@/components/app-components/LocationAutoComplete";
import {LocationApi, type LocationRequestCreate, schemaLocationRequestCreate} from "@/api/location.api.ts";

const initialState: LocationRequestCreate = {
  name: '',
  latitude: null,
  longitude: null,
  parent_id: null
};

const INPUT_NAME_MIN_LENGTH = 1;
const INPUT_NAME_MAX_LENGTH = 255;
const INPUT_LATITUDE_MIN_VALUE = -90;
const INPUT_LATITUDE_MAX_VALUE = 90;
const INPUT_LONGITUDE_MIN_VALUE = -180;
const INPUT_LONGITUDE_MAX_VALUE = 180;

export default function Location({recordId, onSave, onClose, onHelp}:{
  recordId: number | undefined,
  onSave: (location: LocationRequestCreate) => void,
  onClose: () => void,
  onHelp?: () => void,
}) {

  const [location, setLocation] = useState<LocationRequestCreate>(initialState);
  const {data, isFetching, isSuccess, error} = LocationApi.useGetLocation({ id: recordId });
  const isValid = schemaLocationRequestCreate.safeParse(location).success;

  useEffect(() => {
    if( isSuccess ) {
      setLocation( prevState => ({
        ...prevState,
        ...data
      }));
    }
  }, [isSuccess, data]);

  return (
    <EditDrawer
      title={'Location'}
      onOk={()=>onSave(location)}
      onClose={onClose}
      loading={false}
      cancelText={'cancel'}
      okText={'ok'}
      okButtonProps={{ disabled: !isValid }}
      onHelp={onHelp}
    >
      { error ? error.message : null}
      <Row gutter={[16,16]}>
        <Col span={24}>
          <Label
            title='Название'
            icon={<MdOutlineFactory/>}
            disabled={isFetching}
            required
          />
          <Input
            value={location.name}
            maxLength={INPUT_NAME_MAX_LENGTH}
            minLength={INPUT_NAME_MIN_LENGTH}
            onChange={e => setLocation(prevState => ({...prevState, name: e.target.value}))}
            disabled={isFetching}
            allowClear
          />
        </Col>
        <Col span={12}>
          <Label
            title='Широта'
            icon={<MdOutlineFactory/>}
            disabled={isFetching}
            required
          />
          <InputNumber
            value={location.latitude}
            min={INPUT_LATITUDE_MIN_VALUE}
            max={INPUT_LATITUDE_MAX_VALUE}
            step={0.000001}
            onChange={e => setLocation(prevState => ({...prevState, latitude: e}))}
            disabled={isFetching}
            style={{ width: '100%'}}
          />
        </Col>
        <Col span={12}>
          <Label
            title='Широта'
            icon={<MdOutlineFactory/>}
            disabled={isFetching}
            required
          />
          <InputNumber
            value={location.longitude}
            min={INPUT_LONGITUDE_MIN_VALUE}
            max={INPUT_LONGITUDE_MAX_VALUE}
            step={0.000001}
            onChange={e => setLocation(prevState => ({...prevState, longitude: e}))}
            disabled={isFetching}
            style={{ width: '100%'}}
          />
        </Col>
        <Col span={24}>
          <Label
            title='Широта'
            icon={<MdOutlineFactory/>}
            disabled={isFetching}
            required
          />
          <LocationAutoComplete
            parent={location.parent_id}
            onChange={()=>console.log('onChange')}
            disabled={false}
          />
        </Col>
      </Row>
    </EditDrawer>
  );
}