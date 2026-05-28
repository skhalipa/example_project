import { GrSettingsOption } from "react-icons/gr";
import {useState} from "react";
import {Col, Drawer, Flex, Radio, Row, Switch} from "antd";


export function NavTheme() {

  const [edit, setEdit] = useState(false);

  const ThemeEdit = ({onClose}:{
    onClose: () => void
  }) => {

    return (
      <Drawer title='Настройки темы' open onClose={onClose}>
        <Row gutter={[16,16]}>
          <Col span={24}>
            <Flex justify='space-between'>
              <div>Тип Навигации:</div>
              <div>
                <Radio.Group optionType='button' buttonStyle='outline' options={[
                  {label: 'Слева', value: 'top'},
                  {label: 'Сверху', value: 'side'}
                ]} />
              </div>
            </Flex>
          </Col>
          <Col span={24}>
            <Flex justify='space-between'>
              <div>Минимизация панели</div>
              <div><Switch /></div>
            </Flex>
          </Col>
          <Col span={24}>
            <Flex justify='space-between'>
              <div>Темная Тема</div>
              <div><Switch /></div>
            </Flex>
          </Col>
          <Col span={24}>
            <Flex justify='space-between'>
              <div>Направление Текста</div>
              <div>
                <Radio.Group optionType='button' buttonStyle='outline' options={[
                  {label: 'LTR', value: 'ltr'},
                  {label: 'RTL', value: 'rtl'}
                ]} />
              </div>
            </Flex>
          </Col>
          <Col span={24}>
            <Flex justify='space-between'>
              <div>Размер элементов</div>
              <div>
                <Radio.Group optionType='button' buttonStyle='outline' options={[
                  {label: 'small', value: 'small'},
                  {label: 'middle', value: 'middle'},
                  {label: 'large', value: 'large'},
                ]} />
              </div>
            </Flex>
          </Col>
        </Row>
      </Drawer>
    )
  }

  return (
    <>
      <GrSettingsOption onClick={()=>setEdit(true)}/>
      {edit && (
        <ThemeEdit onClose={()=>setEdit(false)}/>
      )}
    </>
  );
}