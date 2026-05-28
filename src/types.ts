import type {ColumnType} from "antd/lib/table";
import type {ReactNode} from "react";
import {z} from "zod";

export type TableExtendedColumns<T> = ColumnType<T> & {
  hidden: boolean,
  icon?: ReactNode,
};

export type TableRowIdentifier = {
  id: number,
}

export const MetaSchema = z.object({
  current_page: z.number().optional(),
  per_page: z.number().optional(),
  total: z.number().optional(),
});

export type Meta = z.infer<typeof MetaSchema>;

export type SortOrder = 'ascend'|'descend';

export interface ListRequest {
  page?: number,      // Current page
  size?: number,      // Items per page

  sort?: string,      // Sort Column
  order?: SortOrder,  // Sort Value

  filter?: string,    // Filter Column
  search?: string,    // Filter Value
}
