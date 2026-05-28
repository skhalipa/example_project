import {AutoComplete} from "antd";
import {type CSSProperties, useState} from "react";
import {FactoryApi, type FactoryRequestItem, type FactoryResponseItem} from "@/api/factory.api.ts";

export default function FactoryAutoComplete({onChange, disabled=false, placeholder=undefined, style={width: '100%'}}:{
  onChange: (factory: FactoryRequestItem|undefined) => void,
  disabled: boolean,
  placeholder?: string,
  style?: CSSProperties,
}) {

  const [search, setSearch] = useState<string|undefined>(undefined);
  const [value, setValue] = useState<FactoryResponseItem|undefined>(undefined);

  const {data, isSuccess} = FactoryApi.useGetFactories({
    filter: 'name',
    search: search && search.length > 2 ? search : undefined
  });

  function onSelect(_title: string, item: FactoryResponseItem) {
    setValue(item);
    onChange(item);
  }

  return (
    <>
      <AutoComplete
        options={isSuccess && data?.data ? data.data : undefined}
        fieldNames={{ label: 'name', value: 'id' }}
        value={value?.name}
        onSelect={(title, item) => onSelect(title, item)}
        onChange={(text) => setSearch(text && text.length ? text : undefined)}
        placeholder={placeholder}
        style={style}
        allowClear
        onClear={()=>setValue(undefined)}
        disabled={disabled}
      />
    </>
  );
}