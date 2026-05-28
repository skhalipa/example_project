import type {ReactNode} from "react";
import {Badge, Flex, Popover, theme, Typography} from "antd";
import styles from "./styles.module.scss";
import {QuestionCircleOutlined} from "@ant-design/icons";

export default function Label({title, description, icon=undefined, disabled=false, required=false}:{
  title: string,
  description?: string,
  icon?: ReactNode,
  disabled?: boolean,
  required?: boolean,
}) {

  const {
    token: { colorTextDisabled, colorTextDescription, colorWarningText },
  } = theme.useToken();


  return (
    <Flex justify='space-between' align='center' gap={5} className={styles.Label}>
      <div>
        { icon && (
          <span className={styles.LabelIcon} style={{ color: `${disabled ? colorTextDisabled : colorTextDescription}`}}>
            {icon}
          </span>
        )}

        { required ? (
            <Badge dot color={ disabled ? colorTextDisabled : colorWarningText}>
              <span className={styles.LabelTitle} style={{ color: `${disabled ? colorTextDisabled : colorTextDescription}`}}>{title}</span>
            </Badge>
          ) : (
          <span className={styles.LabelTitle} style={{ color: `${disabled ? colorTextDisabled : colorTextDescription}`}}>
            {title}
          </span>
        )}
      </div>

      { description && (
        <div>
          { disabled ? (
            <Typography.Text style={{ color: `${disabled ? colorTextDisabled : colorTextDescription}`}}>
              <QuestionCircleOutlined/>
            </Typography.Text>
          ) : (
            <Popover content={description} trigger={['click']}>
              <Typography.Link><QuestionCircleOutlined/></Typography.Link>
            </Popover>
          )}
        </div>
      )}

    </Flex>
  );
}