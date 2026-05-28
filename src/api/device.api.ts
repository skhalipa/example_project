import {z} from "zod";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import axiosClient from "@/axiosClient.ts";
import {schemaFactoryResponseItem} from "@/api/factory.api.ts";


export const schemaDeviceRequestItem = z.object({
  id: z.number().positive().nullish(),
});

export const schemaDeviceRequestList = z.object({
  page: z.number().positive().default(1).optional(),
  size: z.number().positive().default(10).optional(),
  sort: z.string().default('id').nullish(),
  order: z.enum(['ascend', 'descend']).default('ascend').nullish(),
  filter: z.string().nullish(),
  search: z.string().nullish(),
});

export const schemaDeviceRequestDelete = z.object({
  ids: z.array(z.number().positive()),
});

export const schemaDeviceRequestUpdate = z.object({
});

export const schemaDeviceRequestCreate = schemaDeviceRequestUpdate.omit({
  id: true
});

export const schemaDeviceResponseItem = z.object({
  id: z.number().positive(),
  name: z.string().min(1).max(255),
  description: z.string().max(500).nullable(),
  url: z.url().min(1).max(255),
  factory_id: z.number().positive(),
  type_id: z.number().positive(),
  factory: schemaFactoryResponseItem,
});

export const schemaDeviceResponseList = z.object({
  get data() {
    return z.array(schemaDeviceResponseItem);
  },
  meta: z.object({
    current_page: z.number().positive().optional(),
    per_page: z.number().positive().optional(),
    total: z.number().min(0).optional(),
  })
});

export const schemaDeviceResponseDelete = z.array(schemaDeviceResponseItem).nullable();

export type DeviceRequestItem = z.infer<typeof schemaDeviceRequestItem>;
export type DeviceRequestList = z.infer<typeof schemaDeviceRequestList>;
export type DeviceRequestDelete = z.infer<typeof schemaDeviceRequestDelete>;
export type DeviceRequestUpdate = z.infer<typeof schemaDeviceRequestUpdate>;
export type DeviceRequestCreate = z.infer<typeof schemaDeviceRequestCreate>;

export type DeviceResponseItem = z.infer<typeof schemaDeviceResponseItem>;
export type DeviceResponseList = z.infer<typeof schemaDeviceResponseList>;
export type DeviceResponseDelete = z.infer<typeof schemaDeviceResponseDelete>;
export type DeviceResponseUpdate = z.infer<typeof schemaDeviceResponseItem>;
export type DeviceResponseCreate = z.infer<typeof schemaDeviceResponseItem>;

export const DeviceApi = {

  useCreateDevice: ()=> {
    const queryClient = useQueryClient();
    return useMutation({
      mutationKey: ['device', 'create'],
      mutationFn: async (request: DeviceRequestCreate): Promise<DeviceResponseCreate> => {
        return await axiosClient.post('/device', request)
          .then(response => schemaDeviceResponseItem.parse(response.data));
      },
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: ['device', 'list'],
        });
      },
    });
  },

  useUpdateDevice: () => {
    const queryClient = useQueryClient();
    return useMutation({
      mutationKey: ['device', 'update'],
      mutationFn: async (request: DeviceRequestUpdate): Promise<DeviceResponseUpdate> => {
        return await axiosClient.put('/device', request)
          .then( response => schemaDeviceResponseItem.parse(response.data));
      },
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: ['device', 'list'],
        });
      },
    });
  },

  useDeleteDevices: () => {
    const queryClient = useQueryClient();
    return useMutation({
      mutationKey: ['device', 'delete'],
      mutationFn: async (request: DeviceRequestDelete): Promise<DeviceResponseDelete> => {
        return await axiosClient.delete('/device', {
          params: request
        }).then( response => schemaDeviceResponseDelete.parse(response.data));
      },
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: ['device', 'list'],
        });
      },
    });
  },

  useGetDevices: (request: DeviceRequestList) => {
    return useQuery({
      queryKey: ['device', 'list', request],
      queryFn: async (): Promise<DeviceResponseList> => {
        schemaDeviceRequestList.parse(request);
        return await axiosClient.get('/devices', {
          params: request
        }).then( response => schemaDeviceResponseList.parse(response.data));
      },
    });
  },

  useGetDevice: (request: DeviceRequestItem)=> {
    return useQuery({
      enabled: !!request.id,
      queryKey: ['device', 'item', request],
      queryFn: async (): Promise<DeviceResponseItem> => {
        schemaDeviceRequestItem.parse(request);
        return await axiosClient.get('/device', {
          params: request
        }).then( response => schemaDeviceResponseItem.parse(response.data));
      },
    });
  },
}
