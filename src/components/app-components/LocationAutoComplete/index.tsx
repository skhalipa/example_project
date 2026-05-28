import {AutoComplete} from "antd";
import {type CSSProperties, useEffect, useState} from "react";
import {LocationApi, type LocationResponseItem} from "@/api/location.api.ts";

export default function LocationAutoComplete({parent, onChange, disabled=false, placeholder=undefined, style={width: '100%'}}:{
  parent: LocationResponseItem|null|undefined,
  onChange: (parent: LocationResponseItem|undefined) => void,
  disabled: boolean,
  placeholder?: string,
  style?: CSSProperties
}) {

  const [search, setSearch] = useState<string|undefined>(undefined);
  const [value, setValue] = useState<LocationResponseItem|undefined>(undefined);

  const {data, isSuccess} = LocationApi.useGetLocations({
    filter: 'name',
    search: search && search.length > 2 ? search : undefined
  });

  useEffect(()=>{
    if( parent ) setValue(parent);
  }, [parent]);

  function onSelect(_title: string, item: LocationResponseItem) {
    setValue(item);
    onChange(item);
  }

  return (
    <>
      <AutoComplete
        options={isSuccess && data?.data ? data.data : undefined}
        fieldNames={{ label: 'name', value: 'id' }}
        value={value?.name}
        onSelect={(title, item)=>onSelect(title, item)}
        onChange={(text)=>setSearch(text && text.length ? text : undefined)}
        placeholder={placeholder}
        style={style}
        allowClear
        onClear={()=>setValue(undefined)}
        disabled={disabled}
      />
    </>
  )
}