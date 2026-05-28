import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import axiosClient from "@/axiosClient.ts";
import {z} from "zod";
import {schemaLocationResponseItem} from "@/api/location.api.ts";

export const schemaRegistryRequestItem = z.object({
  id: z.number().positive().nullish(),
});

export const schemaRegistryRequestList = z.object({
  raw: z.boolean().optional(),
  page: z.number().positive().default(1).optional(),
  size: z.number().positive().default(10).optional(),
  sort: z.string().default('id').nullish(),
  order: z.enum(['ascend', 'descend']).default('ascend').nullish(),
  filter: z.string().nullish(),
  search: z.string().nullish(),
});

export const schemaRegistryRequestDelete = z.object({
  ids: z.array(z.number().positive()),
});

export const schemaRegistryRequestUpdate = z.object({
  id: z.number().positive().optional(),
  name: z.string().min(1).max(255),
  description: z.string().max(500).nullable(),
  device_id: z.number().positive(),
  location_id: z.number().positive(),
});

export const schemaRegistryRequestCreate = schemaRegistryRequestUpdate.omit({
  id: true
});

export const schemaRegistryResponseItem = z.object({
  id: z.number().positive(),
  name: z.string().min(1).max(255),
  description: z.string().max(500).nullable(),
  device_id: z.number().positive(),
  location_id: z.number().positive(),
  location: schemaLocationResponseItem,
  created_by: z.number().positive().nullish(),
  updated_by: z.number().positive().nullish(),
  deleted_by: z.number().positive().nullish(),
  created_at: z.string().nullable().nullable(),
  updated_at: z.string().nullable().nullable(),
  deleted_at: z.string().nullable().optional()
});

export const schemaRegistryResponseList = z.object({
  get data() {
    return z.array(schemaRegistryResponseItem);
  },
  meta: z.object({
    current_page: z.number().positive().optional(),
    per_page: z.number().positive().optional(),
    total: z.number().min(0).optional(),
  })
});

export const schemaRegistryResponseDelete = z.array(schemaRegistryResponseItem).nullable();

export type RegistryRequestItem = z.infer<typeof schemaRegistryRequestItem>;
export type RegistryRequestList = z.infer<typeof schemaRegistryRequestList>;
export type RegistryRequestDelete = z.infer<typeof schemaRegistryRequestDelete>;
export type RegistryRequestUpdate = z.infer<typeof schemaRegistryRequestUpdate>;
export type RegistryRequestCreate = z.infer<typeof schemaRegistryRequestCreate>;

export type RegistryResponseItem = z.infer<typeof schemaRegistryResponseItem>;
export type RegistryResponseList = z.infer<typeof schemaRegistryResponseList>;
export type RegistryResponseDelete = z.infer<typeof schemaRegistryResponseDelete>;
export type RegistryResponseUpdate = z.infer<typeof schemaRegistryResponseItem>;
export type RegistryResponseCreate = z.infer<typeof schemaRegistryResponseItem>;

export const RegistryApi = {

  useCreateRegistry: ()=> {
    const queryClient = useQueryClient();
    return useMutation({
      mutationKey: ['registry', 'create'],
      mutationFn: async (request: RegistryRequestCreate): Promise<RegistryResponseCreate> => {
        return await axiosClient.post('/registry', request)
          .then( response => schemaRegistryResponseItem.parse(response.data));
      },
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: ['registry', 'list']
        })
      },
    });
  },
  
  useUpdateRegistry: () => {
    const queryClient = useQueryClient();
    return useMutation({
      mutationKey: ['registry', 'update'],
      mutationFn: async (request: RegistryRequestUpdate): Promise<RegistryResponseUpdate> => {
        return await axiosClient.put('/registry', request)
          .then( response => schemaRegistryResponseItem.parse(response.data));
      },
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: ['registry', 'list']
        })
      },
    });
  },
  
  useDeleteRegistries: () => {
    const queryClient = useQueryClient();
    return useMutation({
      mutationKey: ['registry', 'delete'],
      mutationFn: async (request: RegistryRequestDelete): Promise<RegistryResponseDelete> => {
        return await axiosClient.delete('/registry', {
          params: request
        }).then( response => schemaRegistryResponseDelete.parse(response.data));
      },
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: ['registry', 'list']
        });
      },
    });
  },
  
  useGetRegistries: (request: RegistryRequestList) => {
    return useQuery({
      queryKey: ['registry', 'list', request],
      queryFn: async (): Promise<RegistryResponseList> => {
        schemaRegistryRequestList.parse(request);
        return await axiosClient.get('/registries', {
          params: request
        }).then( response => schemaRegistryResponseList.parse(response.data));
      }
    });
  },
  
  useGetRegistry: (request: RegistryRequestItem) => {
    return useQuery({
      enabled: !!request.id,
      queryKey: ['registry', 'item', request],
      queryFn: async (): Promise<RegistryResponseItem> => {
        schemaRegistryRequestItem.parse(request);
        return await axiosClient.get('/registry', {
          params: request
        }).then( response => schemaRegistryResponseItem.parse(response.data));
      }
    });
  },
}