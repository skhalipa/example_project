import ListView from "@/components/pages-components/ListView";
import type {SortOrder, TableExtendedColumns} from "@/types.ts";
import {App, Typography} from "antd";
import {useState} from "react";
import PageHeader from "@/components/pages-components/PageHeader";
import {MdOutlineFactory} from "react-icons/md";
import {DeleteOutlined, PlusOutlined, QuestionCircleOutlined} from "@ant-design/icons";
import Factory from "@/components/app-components/Factory";
import {FactoryApi, type FactoryRequestCreate, type FactoryResponseItem} from "@/api/factory.api.ts";

export default function Factories() {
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
  const createFactory = FactoryApi.useCreateFactory();
  const updateFactory = FactoryApi.useUpdateFactory();
  const deleteFactories = FactoryApi.useDeleteFactories();
  const getFactories = FactoryApi.useGetFactories({
    page: pageCurrent,
    size: pageSize,
    sort: sortColumn,
    order: sortOrder,
    filter: filterColumn,
    search: filterSearch
  });

  const columns: TableExtendedColumns<FactoryResponseItem>[] = [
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
        return <Typography.Link onClick={ () => onEdit(record.id)}>{text}</Typography.Link>
      }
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
      key: 'updated_at',
      dataIndex: 'updated_at',
      title: 'updated_at',
      sorter: true,
      filtered: true,
      hidden: false,
    },
  ];

  function onEdit(id: number|undefined) {
    setEditRecord(id);
    setEditVisible(true);
  }

  function onCreate(factory: FactoryRequestCreate) {
    createFactory.mutate({
      name: factory.name,
      url: factory.url,
      description: factory.description,
    },{
      onSuccess: async ()=> {
        message.success('create success');
        setEditVisible(false);
        setEditRecord(undefined);
      },
      onError: async (error) => {
        message.error('create error');
        console.log(error);
      },
    });
  }

  function onUpdate(factory: FactoryRequestCreate) {
    updateFactory.mutate({
      id: editRecord,
      name: factory.name,
      url: factory.url,
      description: factory.description,
    }, {
      onSuccess: async () => {
        message.success('update success');
        setEditVisible(false);
        setEditRecord(undefined);
      },
      onError: async (error) => {
        message.error('update error');
        console.log(error);
      }
    });
  }

  function onDelete() {
    deleteFactories.mutate({
      ids: selected
    }, {
      onSuccess: async () => {
        message.success('Success');
        setSelected([]);
      },
      onError: async (error) => {
        message.error('Failed');
        console.log(error);
      }
    });
  }

  return (
    <>

      <PageHeader
        title='Factories'
        icon={<MdOutlineFactory/>}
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
            label: 'Help',
            icon: <QuestionCircleOutlined/>,
            type: 'default',
            onClick: () => console.log('onHelp button pressed')
          }
        ]}
      />

      { getFactories.error ? getFactories.error.message : null }
      <ListView
        columns={columns}
        data={getFactories.data?.data}
        loading={getFactories.isFetching}
        onRowSelection={setSelected}
        onSort={(column, order)=>{
          setSortColumn(column);
          setSortOrder(order);
        }}
        onPagination={(current, size)=>{
          setPageCurrent(current);
          setPageSize(size);
        }}
        paginationMeta={getFactories.data?.meta}
        showSearch
        onSearch={(column, search) => {
          setFilterColumn(column);
          setFilterSearch(search);
        }}
      />

      { editVisible && (
        <Factory
          recordId={editRecord}
          onSave={(factory) => editRecord ? onUpdate(factory) : onCreate(factory) }
          onClose={()=>setEditVisible(false)}
        />
      )}

    </>
  );
}