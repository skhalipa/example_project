import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import axiosClient from "@/axiosClient.ts";
import {z} from "zod";

export const schemaFactoryRequestItem = z.object({
  id: z.number().positive().nullish(),
});

export const schemaFactoryRequestList = z.object({
  page: z.number().positive().default(1).optional(),
  size: z.number().positive().default(10).optional(),
  sort: z.string().default('id').nullish(),
  order: z.enum(['ascend', 'descend']).default('ascend').nullish(),
  filter: z.string().nullish(),
  search: z.string().nullish(),
});

export const schemaFactoryRequestDelete = z.object({
  ids: z.array(z.number().positive()),
});

export const schemaFactoryRequestUpdate = z.object({
  id: z.number().positive().optional(),
  name: z.string().min(1).max(255),
  description: z.string().max(500).nullable(),
  url: z.url().min(1).max(255),
});

export const schemaFactoryRequestCreate = schemaFactoryRequestUpdate.omit({
  id: true
});

export const schemaFactoryResponseItem = z.object({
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

export const schemaFactoryResponseList = z.object({
  get data() {
    return z.array(schemaFactoryResponseItem);
  },
  meta: z.object({
    current_page: z.number().positive().optional(),
    per_page: z.number().positive().optional(),
    total: z.number().min(0).optional(),
  })
});

export const schemaFactoryResponseDelete = z.array(schemaFactoryResponseItem).nullable();

export type FactoryRequestItem = z.infer<typeof schemaFactoryRequestItem>;
export type FactoryRequestList = z.infer<typeof schemaFactoryRequestList>;
export type FactoryRequestDelete = z.infer<typeof schemaFactoryRequestDelete>;
export type FactoryRequestUpdate = z.infer<typeof schemaFactoryRequestUpdate>;
export type FactoryRequestCreate = z.infer<typeof schemaFactoryRequestCreate>;

export type FactoryResponseItem = z.infer<typeof schemaFactoryResponseItem>;
export type FactoryResponseList = z.infer<typeof schemaFactoryResponseList>;
export type FactoryResponseDelete = z.infer<typeof schemaFactoryResponseDelete>;
export type FactoryResponseUpdate = z.infer<typeof schemaFactoryResponseItem>;
export type FactoryResponseCreate = z.infer<typeof schemaFactoryResponseItem>;

export const FactoryApi = {

  useCreateFactory: ()=> {
    const queryClient = useQueryClient();
    return useMutation({
      mutationKey: ['factory', 'create'],
      mutationFn: async (request: FactoryRequestCreate): Promise<FactoryResponseCreate> => {
        return await axiosClient.post('/factory', request)
          .then( response => schemaFactoryResponseItem.parse(response.data));
      },
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: ['factory', 'list']
        })
      },
    });
  },
  
  useUpdateFactory: () => {
    const queryClient = useQueryClient();
    return useMutation({
      mutationKey: ['factory', 'update'],
      mutationFn: async (request: FactoryRequestUpdate): Promise<FactoryResponseUpdate> => {
        return await axiosClient.put('/factory', request)
          .then( response => schemaFactoryResponseItem.parse(response.data));
      },
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: ['factory', 'list']
        })
      },
    });
  },
  
  useDeleteFactories: () => {
    const queryClient = useQueryClient();
    return useMutation({
      mutationKey: ['factory', 'delete'],
      mutationFn: async (request: FactoryRequestDelete): Promise<FactoryResponseDelete> => {
        return await axiosClient.delete('/factory', {
          params: request
        }).then( response => schemaFactoryResponseDelete.parse(response.data));
      },
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: ['factory', 'list']
        });
      },
    });
  },
  
  useGetFactories: (request: FactoryRequestList) => {
    return useQuery({
      queryKey: ['factory', 'list', request],
      queryFn: async (): Promise<FactoryResponseList> => {
        schemaFactoryRequestList.parse(request);
        return await axiosClient.get('/factories', {
          params: request
        }).then( response => schemaFactoryResponseList.parse(response.data));
      }
    });
  },
  
  useGetFactory: (request: FactoryRequestItem) => {
    return useQuery({
      enabled: !!request.id,
      queryKey: ['factory', 'item', request],
      queryFn: async (): Promise<FactoryResponseItem> => {
        schemaFactoryRequestItem.parse(request);
        return await axiosClient.get('/factory', {
          params: request
        }).then( response => schemaFactoryResponseItem.parse(response.data));
      }
    });
  },
}