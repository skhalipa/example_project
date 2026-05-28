import {DeleteOutlined, PlusOutlined, QuestionCircleOutlined, UnlockOutlined} from "@ant-design/icons";
import PageHeader from "@/components/pages-components/PageHeader";
import {PiUsersBold} from "react-icons/pi";
import {useState} from "react";
import {App, Typography} from "antd";
import {
  UserApi,
  type UserRequestCreate,
  type UserResponseItem,
} from "@/api/user.api.ts";
import type {SortOrder, TableExtendedColumns} from "@/types.ts";
import ListView from "@/components/pages-components/ListView";
import UserRoleTag from "@/components/app-components/UserRoleTag";
import UserStatusTag from "@/components/app-components/UserStatusTag";
import User from "@/components/app-components/User";

export default function Users() {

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
  const createUser = UserApi.useCreateUser();
  const updateUser = UserApi.useUpdateUser();
  const deleteUsers = UserApi.useDeleteUsers();
  const getUsers = UserApi.useGetUsers({
    page: pageCurrent,
    size: pageSize,
    sort: sortColumn,
    order: sortOrder,
    filter: filterColumn,
    search: filterSearch
  });

  // Table columns
  const columns: TableExtendedColumns<UserResponseItem>[] = [
    {
      key: 'id',
      dataIndex: 'id',
      title: 'id',
      sorter: true,
      filtered: true,
      hidden: false,
    },
    {
      key: 'initials',
      dataIndex: 'initials',
      title: 'initials',
      sorter: true,
      filtered: true,
      hidden: false,
      render: (text, record) => {
        return <Typography.Link onClick={()=>onEdit(record.id)}>{text}</Typography.Link>
      }
    },
    {
      key: 'email',
      dataIndex: 'email',
      title: 'email',
      sorter: true,
      filtered: true,
      hidden: false,
    },
    {
      key: 'role',
      dataIndex: 'role',
      title: 'role',
      sorter: true,
      filtered: true,
      hidden: false,
      align: 'center',
      render: text => <UserRoleTag role={text} />
    },
    {
      key: 'status',
      dataIndex: 'status',
      title: 'status',
      sorter: true,
      filtered: true,
      hidden: false,
      align: 'center',
      render: text => <UserStatusTag status={text} />
    },
    {
      key: 'created_at',
      dataIndex: 'created_at',
      title: 'created_at',
      sorter: true,
      filtered: true,
      hidden: false,
      align: 'center',
    },
    {
      key: 'updated_at',
      dataIndex: 'updated_at',
      title: 'updated_at',
      sorter: true,
      filtered: true,
      hidden: false,
      align: 'center',
    },
    {
      key: 'deleted_at',
      dataIndex: 'deleted_at',
      title: 'deleted_at',
      sorter: true,
      filtered: true,
      hidden: false,
      align: 'center',
    },
  ];

  function onCreate(user: UserRequestCreate) {

  }

  function onUpdate(user: UserRequestCreate) {

  }

  function onEdit(id: number|undefined) {
    setEditRecord(id);
    setEditVisible(true);
  }

  function onDelete() {
    deleteUsers.mutate({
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
        title='Users'
        icon={<PiUsersBold/>}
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
            onClick: () => console.log('Help button pressed'),
          }
        ]}
      />

      {getUsers.error ? getUsers.error.message : null}
      <ListView
        columns={columns}
        data={getUsers.data?.data}
        loading={getUsers.isFetching}
        onRowSelection={setSelected}
        onSort={(column, order)=>{
          setSortColumn(column);
          setSortOrder(order);
        }}
        onPagination={(current, size)=>{
          setPageCurrent(current);
          setPageSize(size);
        }}
        paginationMeta={getUsers.data?.meta}
        showSearch
        onSearch={(filter, search) => {
          setFilterColumn(filter);
          setFilterSearch(search);
        }}
      />

      { editVisible && (
        <User
          recordId={editRecord}
          onSave={(user) => editRecord ? onUpdate(user) : onCreate(user)}
          onClose={()=>setEditVisible(false)}
        />
      )}
    </>
  );
}