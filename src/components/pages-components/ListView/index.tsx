import {Col, Input, Row, Select, type SelectProps, Table, type TablePaginationConfig} from "antd";
import type {FilterValue, SorterResult} from "antd/es/table/interface";
import useIsMobile from "@/hooks/useIsMobile.ts";
import type {Meta, SortOrder, TableExtendedColumns, TableRowIdentifier} from "@/types.ts";
import {useState} from "react";

export default function ListView<T extends TableRowIdentifier>({columns, data, onRowSelection, onSort, onPagination, showSearch=false, onSearch=undefined, loading=false, paginationMeta}:{
  columns: TableExtendedColumns<T>[]|undefined,
  data: T[]|undefined,
  loading: boolean,
  onRowSelection: (ids: number[]) => void,
  onSort: (column: string|undefined, order: SortOrder|undefined) => void,
  onPagination: (current: number, size: number) => void,
  paginationMeta?: Meta,
  showSearch?: boolean,
  onSearch?: (filter: string|undefined, search: string|undefined) => void,
}) {

  const isMobile = useIsMobile();
  const [filter, setFilter] = useState<string|undefined>(undefined);

  function onChange(pagination: TablePaginationConfig,
                    _filters: Record<string, FilterValue | null>,
                    sorter: SorterResult<T> | SorterResult<T>[]) {

    // Pagination
    if( pagination.current && pagination.pageSize ) {
      if( paginationMeta?.current_page !== pagination.current || paginationMeta?.per_page !== pagination.pageSize ) {
        onPagination(pagination.current, pagination.pageSize);
      }
    }

    // Sorting
    if( 'column' in sorter
      && sorter.column !== undefined
      && 'order' in sorter
      && (sorter.order === 'ascend' || sorter.order === 'descend') ) {
        if( sorter.column.dataIndex ) {
          onSort(sorter.column.dataIndex.toString(), sorter.order);
        }
    } else {
      onSort(undefined, undefined);
    }
  }

  function SearchOptions() {
    const options: SelectProps['options'] = [
      { label: 'All', value: 'all' },
    ];

    columns?.forEach( column => {
      if( typeof column.dataIndex?.toString() === 'string' && column.filtered ) {
        options.push({
          label: column.dataIndex?.toString(),
          value: column.key?.toString(),
        })
      }
    });

    return (
      <Select
        style={{ minWidth: '150px' }}
        defaultValue='all'
        value={filter}
        options={options}
        onChange={value=>setFilter(value)}
      />
    );
  }

  function searchBar(){
    return (
      <Row gutter={[16,16]}>
        { showSearch && (
          <Col span={24}>
            <Input.Search
              size='large'
              addonBefore={<SearchOptions />}
              onSearch={(value)=> onSearch ? onSearch(filter, value) : null}
              allowClear
              enterButton
            />
          </Col>
        )}
      </Row>
    )
  }

  return (
    <Table
      columns={columns ? columns.filter(e=> !e.hidden): []}
      rowKey={ record => record.id }
      dataSource={data}
      size={isMobile ? 'small' : 'middle'}
      title={searchBar}
      pagination={{
        current: paginationMeta?.current_page ,
        total: paginationMeta?.total,
        pageSize: paginationMeta?.per_page,
        pageSizeOptions: [10,20,50,100],
        defaultCurrent: 1,
        showLessItems: true,
        showQuickJumper: true,
        showSizeChanger: true,
      }}
      // onRow={(row: T)=> ({
      //   onClick: () => console.log('row click', row),
      // })}
      loading={loading}
      onChange={onChange}
      rowSelection={{
        type: 'checkbox',
        onChange: (_keys, rows: T[]) => {
          onRowSelection(rows.map( row => row?.id))
        }
      }}
    />
  );
}