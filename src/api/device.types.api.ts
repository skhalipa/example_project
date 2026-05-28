import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import axiosClient from "@/axiosClient.ts";
import {z} from "zod";

export const schemaDeviceTypeRequestItem = z.object({
  id: z.number().positive().nullish(),
});

export const schemaDeviceTypeRequestList = z.object({
  page: z.number().positive().default(1).optional(),
  size: z.number().positive().default(10).optional(),
  sort: z.string().default('id').nullish(),
  order: z.enum(['ascend', 'descend']).default('ascend').nullish(),
  filter: z.string().nullish(),
  search: z.string().nullish(),
});

export const schemaDeviceTypeRequestDelete = z.object({
  ids: z.array(z.number().positive()),
});

export const schemaDeviceTypeRequestUpdate = z.object({
  id: z.number().positive().optional(),
  name: z.string().min(1).max(255),
  description: z.string().max(500).nullable(),
  url: z.url().min(1).max(255),
});

export const schemaDeviceTypeRequestCreate = schemaDeviceTypeRequestUpdate.omit({
  id: true
});

export const schemaDeviceTypeResponseItem = z.object({
  id: z.number().positive(),
  name: z.string().min(1).max(255),
  description: z.string().max(500).nullable(),
  url: z.url().min(1).max(255),
  created_by: z.number().positive().nullish(),
  updated_by: z.number().positive().nullish(),
  deleted_by: z.number().positive().nullish(),
  created_at: z.string().nullable().nullable(),
  updated_at: z.string().nullable().nullable(),
  deleted_at: z.string().nullable().optional()
});

export const schemaDeviceTypeResponseList = z.object({
  get data() {
    return z.array(schemaDeviceTypeResponseItem);
  },
  meta: z.object({
    current_page: z.number().positive().optional(),
    per_page: z.number().positive().optional(),
    total: z.number().min(0).optional(),
  })
});

export const schemaDeviceTypeResponseDelete = z.array(schemaDeviceTypeResponseItem).nullable();

export type DeviceTypeRequestItem = z.infer<typeof schemaDeviceTypeRequestItem>;
export type DeviceTypeRequestList = z.infer<typeof schemaDeviceTypeRequestList>;
export type DeviceTypeRequestDelete = z.infer<typeof schemaDeviceTypeRequestDelete>;
export type DeviceTypeRequestUpdate = z.infer<typeof schemaDeviceTypeRequestUpdate>;
export type DeviceTypeRequestCreate = z.infer<typeof schemaDeviceTypeRequestCreate>;

export type DeviceTypeResponseItem = z.infer<typeof schemaDeviceTypeResponseItem>;
export type DeviceTypeResponseList = z.infer<typeof schemaDeviceTypeResponseList>;
export type DeviceTypeResponseDelete = z.infer<typeof schemaDeviceTypeResponseDelete>;
export type DeviceTypeResponseUpdate = z.infer<typeof schemaDeviceTypeResponseItem>;
export type DeviceTypeResponseCreate = z.infer<typeof schemaDeviceTypeResponseItem>;

export const DeviceTypeApi = {

  useCreateDeviceType: ()=> {
    const queryClient = useQueryClient();
    return useMutation({
      mutationKey: ['device_type', 'create'],
      mutationFn: async (request: DeviceTypeRequestCreate): Promise<DeviceTypeResponseCreate> => {
        return await axiosClient.post('/device/type', request)
          .then( response => schemaDeviceTypeResponseItem.parse(response.data));
      },
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: ['device_type', 'list']
        })
      },
    });
  },

  useUpdateDeviceType: () => {
    const queryClient = useQueryClient();
    return useMutation({
      mutationKey: ['device_type', 'update'],
      mutationFn: async (request: DeviceTypeRequestUpdate): Promise<DeviceTypeResponseUpdate> => {
        return await axiosClient.put('/factory', request)
          .then( response => schemaDeviceTypeResponseItem.parse(response.data));
      },
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: ['device_type', 'list']
        })
      },
    });
  },

  useDeleteFactories: () => {
    const queryClient = useQueryClient();
    return useMutation({
      mutationKey: ['device_type', 'delete'],
      mutationFn: async (request: DeviceTypeRequestDelete): Promise<DeviceTypeResponseDelete> => {
        return await axiosClient.delete('/factory', {
          params: request
        }).then( response => schemaDeviceTypeResponseDelete.parse(response.data));
      },
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: ['device_type', 'list']
        });
      },
    });
  },

  useGetFactories: (request: DeviceTypeRequestList) => {
    return useQuery({
      queryKey: ['device_type', 'list', request],
      queryFn: async (): Promise<DeviceTypeResponseList> => {
        schemaDeviceTypeRequestList.parse(request);
        return await axiosClient.get('/factories', {
          params: request
        }).then( response => schemaDeviceTypeResponseList.parse(response.data));
      }
    });
  },

  useGetDeviceType: (request: DeviceTypeRequestItem) => {
    return useQuery({
      enabled: !!request.id,
      queryKey: ['device_type', 'item', request],
      queryFn: async (): Promise<DeviceTypeResponseItem> => {
        schemaDeviceTypeRequestItem.parse(request);
        return await axiosClient.get('/factory', {
          params: request
        }).then( response => schemaDeviceTypeResponseItem.parse(response.data));
      }
    });
  },
}
