import PageHeader from "@/components/pages-components/PageHeader";
import {DeleteOutlined, PlusOutlined, QuestionCircleOutlined} from "@ant-design/icons";
import type {SortOrder, TableExtendedColumns} from "@/types.ts";
import {useState} from "react";
import {App, Typography} from "antd";
import ListView from "@/components/pages-components/ListView";
import Location from "../Location";
import {GrLocation} from "react-icons/gr";
import {BsTable} from "react-icons/bs";
import {LocationApi, type LocationRequestCreate, type LocationResponseItem} from "@/api/location.api.ts";

export default function Locations() {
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
  const createLocation = LocationApi.useCreateLocation();
  const updateLocation = LocationApi.useUpdateLocation();
  const deleteLocation = LocationApi.useDeleteLocations();
  const getLocations = LocationApi.useGetLocations({
    page: pageCurrent,
    size: pageSize,
    sort: sortColumn,
    order: sortOrder,
    filter: filterColumn,
    search: filterSearch
  });

  // Table columns
  const columns: TableExtendedColumns<LocationResponseItem>[] = [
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
      render: (text, record) => {
        return <Typography.Link onClick={()=>onEdit(record.id)}>{text}</Typography.Link>
      }
    },
    {
      key: 'latitude',
      dataIndex: 'latitude',
      title: 'latitude',
      sorter: true,
      filtered: true,
      hidden: false,
    },
    {
      key: 'longitude',
      dataIndex: 'longitude',
      title: 'longitude',
      sorter: true,
      filtered: true,
      hidden: false,
    },
    {
      key: 'created_at',
      dataIndex: 'created_at',
      title: 'created_at',
      sorter: true,
      filtered: true,
      hidden: false,
    },
    {
      key: 'updated_at',
      dataIndex: 'updated_at',
      title: 'updated_at',
      sorter: true,
      filtered: true,
      hidden: false,
    },
  ];

  function onCreate(location: LocationRequestCreate) {
    createLocation.mutate({
      name: location.name,
      latitude: location.latitude,
      longitude: location.longitude,
      parent_id: location.parent_id,
    }, {
      onSuccess: async () => {
        message.success('create success');
        setEditVisible(false);
        setEditRecord(undefined);
      },
      onError: async () => {
        message.error('create error');
      },
    });
  }

  function onUpdate(location: LocationRequestCreate) {
    updateLocation.mutate({
      id: editRecord,
      name: location.name,
      latitude: location.latitude,
      longitude: location.longitude,
      parent_id: location.parent_id,
    }, {
      onSuccess: async () => {
        message.success('update success');
        setEditVisible(false);
        setEditRecord(undefined);
      },
      onError: async () => {
        message.error('update failed');
      },
    });
  }

  function onEdit(id: number|undefined) {
    setEditRecord(id);
    setEditVisible(true);
  }

  function onDelete() {
    deleteLocation.mutate({
      ids: selected
    }, {
      onSuccess: async () => {
        message.success('delete success');
        setSelected([]);
      },
      onError: async () => {
        message.error('delete failed');
      },
    });
  }

  return (
    <>
      <PageHeader
        title='Locations'
        icon={<GrLocation/>}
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

      {getLocations.error ? getLocations.error.message : null}

      <ListView
        columns={columns}
        data={getLocations.data?.data}
        loading={getLocations.isFetching}
        onRowSelection={setSelected}
        onSort={(column, order)=>{
          setSortColumn(column);
          setSortOrder(order);
        }}
        onPagination={(current, size)=>{
          setPageCurrent(current);
          setPageSize(size);
        }}
        paginationMeta={getLocations.data?.meta}
        showSearch
        onSearch={(filter, search) => {
          setFilterColumn(filter);
          setFilterSearch(search);
        }}
      />

      { editVisible && (
        <Location
          recordId={editRecord}
          onSave={(location) => editRecord ? onUpdate(location) : onCreate(location)}
          onClose={()=>setEditVisible(false)}
        />
      )}

    </>
  );
}
