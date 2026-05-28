import {Col, Input, InputNumber, Row, Space} from "antd";

export default function InputIP() {

  return (
    <Row gutter={[16,16]}>
      <Col span={6}>
        <Input
          type='number'
          minLength={1}
          maxLength={3}
          min={0}
          max={255}
          style={{ width: 70 }}
          variant='filled'
        />
      </Col>
      <Col span={6}>
        <Input
          type='number'
          minLength={1}
          maxLength={3}
          min={0}
          max={255}
          style={{ width: 70 }}
          variant='filled'
        />
      </Col>
      <Col span={6}>
        <Input
          type='number'
          minLength={1}
          maxLength={3}
          min={0}
          max={255}
          style={{ width: 70 }}
          variant='filled'
        />
      </Col>
      <Col span={6}>
        <Input
          type='number'
          minLength={1}
          maxLength={3}
          min={0}
          max={255}
          style={{ width: 70 }}
          variant='filled'
        />
      </Col>
    </Row>
  );
}