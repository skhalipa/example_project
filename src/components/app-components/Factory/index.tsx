import {Col, Input, Row} from "antd";
import {useEffect, useState} from "react";
import Label from "@/components/pages-components/Label";
import {MdOutlineFactory} from "react-icons/md";
import { CgNotes } from "react-icons/cg";
import { TbWorldWww } from "react-icons/tb";
import EditDrawer from "@/components/pages-components/EditDrawer";
import {
  FactoryApi,
  type FactoryRequestCreate,
  schemaFactoryRequestCreate,
  schemaFactoryRequestUpdate
} from "@/api/factory.api.ts";

const INPUT_NAME_MAX_LENGTH=255;
const INPUT_NAME_MIN_LENGTH=3;

const INPUT_URL_MIN_LENGTH=7;
const INPUT_URL_MAX_LENGTH=255;

const INPUT_DESCRIPTION_MIN_LENGTH=0;
const INPUT_DESCRIPTION_MAX_LENGTH=500;

export default function Factory({recordId, onSave, onClose, onHelp}:{
  recordId: number | undefined,
  onSave: (factory: FactoryRequestCreate) => void,
  onClose: () => void,
  onHelp?: () => void,
}) {

  const [name, setName] = useState<string>('');
  const [url, setUrl] = useState<string>('');
  const [description, setDescription] = useState<string|null>(null);
  const {data, isFetching, isSuccess} = FactoryApi.useGetFactory({id: recordId});

  const isValid = recordId
    ? schemaFactoryRequestUpdate.safeParse({
      id: recordId,
      name: name,
      url: url,
      description: description,
    }).success
    : schemaFactoryRequestCreate.safeParse({
      name: name,
      url: url,
      description: description
    }).success;

  useEffect(() => {
    if( isSuccess ) {
      setName(data?.name);
      setUrl(data?.url);
      setDescription(data?.description);
    }
  }, [isSuccess, data]);


  return (
    <EditDrawer
      title={'Factory'}
      onOk={()=>onSave({
        name: name,
        url: url,
        description: description
      })}
      onClose={onClose}
      onHelp={onHelp}
      loading={isFetching}
      cancelText={'cancel'}
      okText={'save'}
      okButtonProps={{ disabled: !isValid }}
    >
      <Row gutter={[16,16]}>
        <Col span={24}>
          <Label
            title='Название'
            icon={<MdOutlineFactory/>}
            disabled={isFetching}
            required
          />
          <Input
            value={name}
            maxLength={INPUT_NAME_MAX_LENGTH}
            minLength={INPUT_NAME_MIN_LENGTH}
            onChange={e => setName(e.target.value)}
            disabled={isFetching}
            allowClear
          />
        </Col>
        <Col span={24}>
          <Label
            title='Web-сайт'
            icon={<TbWorldWww/>}
            disabled={isFetching}
            required
          />
          <Input
            value={url}
            maxLength={INPUT_URL_MAX_LENGTH}
            minLength={INPUT_URL_MIN_LENGTH}
            onChange={e => setUrl(e.target.value)}
            disabled={isFetching}
            allowClear
          />
        </Col>
        <Col span={24}>
          <Label
            title='Описание'
            icon={<CgNotes/>}
            disabled={isFetching}
            required
          />
          <Input.TextArea
            rows={5}
            value={description ? description : undefined}
            maxLength={INPUT_DESCRIPTION_MAX_LENGTH}
            minLength={INPUT_DESCRIPTION_MIN_LENGTH}
            onChange={e => setDescription(e.target.value)}
            disabled={isFetching}
            showCount
          />
        </Col>
      </Row>
    </EditDrawer>
  )
}
