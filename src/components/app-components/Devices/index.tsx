import {DeleteOutlined, PlusOutlined, QuestionCircleOutlined} from "@ant-design/icons";
import {BsMotherboard, BsTable} from "react-icons/bs";
import PageHeader from "@/components/pages-components/PageHeader";
import type {SortOrder, TableExtendedColumns} from "@/types.ts";
import type {DeviceRequestCreate, DeviceResponseItem} from "@/hooks/api/useApiDevice.ts";
import {App} from "antd";
import {useState} from "react";
import {DeviceApi} from "@/api/device.api.ts";
import ListView from "@/components/pages-components/ListView";
import Device from "@/components/app-components/Device";

export default function Devices() {
  const {message} = App.useApp();
  const [selected, setSelected] = useState<number[]>([]);
  const [editRecord, setEditRecord] = useState<number|undefined>(undefined);
  const [editVisible, setEditVisible] = useState<boolean>(false);
  const [pageCurrent, setPageCurrent] = useState<number|undefined>(undefined);
  const [pageSize, setPageSize] = useState<number|undefined>(undefined);
  const [sortColumn, setSortColumn] = useState<string|undefined>(undefined);
  const [sortOrder, setSortOrder] = useState<SortOrder|undefined>(undefined);
  const [filterColumn, setFilterColumn] = useState<string|undefined>(undefined);
  const [filterSearch, setFilterSearch] = useState<string|undefined>(undefined);

  // Api
  const createDevice = DeviceApi.useCreateDevice();
  const updateDevice = DeviceApi.useUpdateDevice();
  const deleteDevice = DeviceApi.useDeleteDevices();
  const getDevices = DeviceApi.useGetDevices({
    page: pageCurrent,
    size: pageSize,
    sort: sortColumn,
    order: sortOrder,
    filter: filterColumn,
    search: filterSearch
  });

  const columns: TableExtendedColumns<DeviceResponseItem>[] = [
    {
      key: 'id',
      dataIndex: 'id',
      title: 'id',
      sorter: true,
      filtered: true,
      hidden: false,
    },
    {
      key: 'name',
      dataIndex: 'name',
      title: 'name',
      sorter: true,
      filtered: true,
      hidden: false,
    },
    {
      key: 'url',
      dataIndex: 'url',
      title: 'url',
      sorter: true,
      filtered: true,
      hidden: false,
    },
    {
      key: 'factory_id',
      dataIndex: 'factory_id',
      title: 'factory',
      sorter: true,
      filtered: true,
      hidden: false,
      render: (_text, record) => {
        return record.factory.name;
      }
    },
    {
      key: 'type',
      dataIndex: 'type_id',
      title: 'type',
      sorter: true,
      filtered: true,
      hidden: false,
    },
  ];

  function onCreate(device: DeviceRequestCreate) {

  }

  function onUpdate(device: DeviceRequestCreate) {

  }

  function onEdit(id: number|undefined) {
    setEditRecord(id);
    setEditVisible(true);
  }

  function onDelete() {}

  return (
    <>
      {JSON.stringify(getDevices.data)}
      <PageHeader
        title='Devices'
        icon={<BsMotherboard/>}
        menuItems={[
          {
            label: 'Delete',
            icon: <DeleteOutlined/>,
            danger: true,
            type: 'primary',
            onClick: onDelete,
            disabled: !selected.length
          },
          {
            label: 'Create',
            icon: <PlusOutlined/>,
            type: 'primary',
            onClick: () => onEdit(undefined),
          },
          {
            label: 'View',
            icon: <BsTable/>,
            type: 'default',
            onClick: ()=>console.log('table'),
          },
          {
            label: 'Help',
            icon: <QuestionCircleOutlined/>,
            type: 'default',
            onClick: () => console.log('Help button pressed'),
          }
        ]}
      />

      { getDevices.error ? getDevices.error.message : null }
      <ListView
        columns={columns}
        data={getDevices.data?.data}
        loading={getDevices.isFetching}
        onRowSelection={setSelected}
        onSort={(column, order)=>{
          setSortColumn(column);
          setSortOrder(order);
        }}
        onPagination={(current, size)=>{
          setPageCurrent(current);
          setPageSize(size);
        }}
        paginationMeta={getDevices.data?.meta}
        showSearch
        onSearch={(filter, search) => {
          setFilterColumn(filter);
          setFilterSearch(search);
        }}
      />

      { editVisible && (
        <Device
          recordId={editRecord}
          onSave={(device) => editRecord ? onUpdate(device) : onSave(device)}
          onClose={() => setEditVisible(false)}
        />
      )}
    </>
  );
}