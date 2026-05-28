import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import axiosClient from "@/axiosClient.ts";
import {z} from "zod";


export const schemaLocationRequestItem = z.object({
  id: z.number().positive().nullish(),
});

export const schemaLocationRequestList = z.object({
  page: z.number().positive().default(1).optional(),
  size: z.number().positive().default(10).optional(),
  sort: z.string().default('id').nullish(),
  order: z.enum(['ascend', 'descend']).default('ascend').nullish(),
  filter: z.string().nullish(),
  search: z.string().nullish(),
});

export const schemaLocationRequestDelete = z.object({
  ids: z.array(z.number().positive()),
});

export const schemaLocationRequestUpdate = z.object({
  id: z.number().positive().optional(),
  name: z.string().min(1).max(255),
  latitude: z.float32().min(-90).max(90).nullable(),
  longitude: z.float32().min(-180).max(180).nullable(),
  parent_id: z.number().positive().nullable(),
});

export const schemaLocationRequestCreate = schemaLocationRequestUpdate.omit({
  id: true
});

export const schemaLocationResponseItem = z.object({
  id: z.number().positive(),
  name: z.string().min(1).max(255),
  latitude: z.float32().min(-90).max(90).nullable(),
  longitude: z.float32().min(-180).max(180).nullable(),
  parent_id: z.number().positive().nullable(),
  get children() {
    return z.array(schemaLocationResponseItem).optional();
  },
  created_by: z.number().positive().nullable(),
  updated_by: z.number().positive().nullable(),
  deleted_by: z.number().positive().nullable(),
  created_at: z.string().nullable().nullable(),
  updated_at: z.string().nullable().nullable(),
  deleted_at: z.string().nullable().optional(),
});

export const schemaLocationResponseList = z.object({
  get data() {
    return z.array(schemaLocationResponseItem);
  },
  meta: z.object({
    current_page: z.number().positive().optional(),
    per_page: z.number().positive().optional(),
    total: z.number().min(0).optional(),
  })
});

export const schemaLocationResponseDelete = z.array(schemaLocationResponseItem).nullable();

export type LocationRequestItem = z.infer<typeof schemaLocationRequestItem>;
export type LocationRequestList = z.infer<typeof schemaLocationRequestList>;
export type LocationRequestDelete = z.infer<typeof schemaLocationRequestDelete>;
export type LocationRequestUpdate = z.infer<typeof schemaLocationRequestUpdate>;
export type LocationRequestCreate = z.infer<typeof schemaLocationRequestCreate>;

export type LocationResponseItem = z.infer<typeof schemaLocationResponseItem>;
export type LocationResponseList = z.infer<typeof schemaLocationResponseList>;
export type LocationResponseDelete = z.infer<typeof schemaLocationResponseDelete>;
export type LocationResponseUpdate = z.infer<typeof schemaLocationResponseItem>;
export type LocationResponseCreate = z.infer<typeof schemaLocationResponseItem>;

export const LocationApi = {

  useCreateLocation: ()=> {
    const queryClient = useQueryClient();
    return useMutation({
      mutationKey: ['location', 'create'],
      mutationFn: async (request: LocationRequestCreate): Promise<LocationResponseCreate> => {
        return await axiosClient.post('/location', request)
          .then(response => schemaLocationResponseItem.parse(response.data));
      },
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: ['location', 'list'],
        });
      },
    });
  },

  useUpdateLocation: ()=> {
    const queryClient = useQueryClient();
    return useMutation({
      mutationKey: ['location', 'update'],
      mutationFn: async (request: LocationRequestUpdate): Promise<LocationResponseUpdate> => {
        return await axiosClient.put('/location', request)
          .then( response => schemaLocationResponseItem.parse(response.data));
      },
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: ['location', 'list'],
        });
      },
    });
  },

  useDeleteLocations: () => {
    const queryClient = useQueryClient();
    return useMutation({
      mutationKey: ['location', 'delete'],
      mutationFn: async (request: LocationRequestDelete): Promise<LocationResponseDelete> => {
        return await axiosClient.delete('/location', {
          params: request
        }).then( response => schemaLocationResponseDelete.parse(response.data));
      },
      onSuccess: async () =>{
        await queryClient.invalidateQueries({
          queryKey: ['location', 'list'],
        });
      },
    });
  },

  useGetLocations: (request: LocationRequestList)=> {
    return useQuery({
      queryKey: ['location', 'list', request],
      queryFn: async (): Promise<LocationResponseList> => {
        schemaLocationRequestList.parse(request);
        return await axiosClient.get('/locations', {
          params: request
        }).then( response => schemaLocationResponseList.parse(response.data));
      },
    });
  },

  useGetLocation: (request: LocationRequestItem) => {
    return useQuery({
      enabled: !!request.id,
      queryKey: ['location', 'item', request],
      queryFn: async (): Promise<LocationResponseItem> => {
        schemaLocationRequestItem.parse(request);
        return await axiosClient.get('/location', {
          params: request
        }).then( response => schemaLocationResponseItem.parse(response.data));
      },
    });
  },

}
