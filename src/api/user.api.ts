import {z} from "zod";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import axiosClient from "@/axiosClient.ts";

export type UserStatus = 'active' | 'inactive';
export type UserRole =   'developer' | 'administrator' | 'employee' | 'client';

export const UserStatuses: UserStatus[] = [
  'active',
  'inactive'
];

export const UserRoles: UserRole[] = [
  'developer',
  'administrator',
  'employee',
  'client'
];

export const schemaUserRequestItem = z.object({
  id: z.number().positive().nullish(),
});

export const schemaUserRequestList = z.object({
  page: z.number().positive().default(1).optional(),
  size: z.number().positive().default(10).optional(),
  sort: z.string().default('id').nullish(),
  order: z.enum(['ascend', 'descend']).default('ascend').nullish(),
  filter: z.string().nullish(),
  search: z.string().nullish(),
});

export const schemaUserRequestDelete = z.object({
  ids: z.array(z.number().positive()),
});

export const schemaUserRequestUpdate = z.object({
  id: z.number().positive(),
  last_name: z.string().min(1).max(50),
  first_name: z.string().min(1).max(50),
  middle_name: z.string().max(50).nullish(),
  avatar: z.string().optional(),
  email: z.email().min(5).max(255),
  role: z.enum(UserRoles),
  status: z.enum(UserStatuses),
});

export const schemaUserRequestCreate = schemaUserRequestUpdate.omit({
  id: true
});

export const schemaUserResponseItem = z.object({
  id: z.number().positive(),
  last_name: z.string().min(1).max(50),
  first_name: z.string().min(1).max(50),
  middle_name: z.string().max(50).nullable(),
  initials: z.string().min(1).max(255),
  avatar: z.string().max(255).nullable(),
  email: z.email().min(5).max(255),
  email_verified_at: z.string().nullable(),
  email_verification_code: z.string().optional(),
  role: z.enum(UserRoles),
  status: z.enum(UserStatuses),
  created_by: z.number().positive().nullable(),
  updated_by: z.number().positive().nullable(),
  deleted_by: z.number().positive().nullable(),
  created_at: z.string().nullable().nullable(),
  updated_at: z.string().nullable().nullable(),
  deleted_at: z.string().nullable().optional(),
});

export const schemaUserResponseList = z.object({
  get data() {
    return z.array(schemaUserResponseItem);
  },
  meta: z.object({
    current_page: z.number().positive().optional(),
    per_page: z.number().positive().optional(),
    total: z.number().min(0).optional(),
  })
});

export const schemaUserResponseDelete = z.array(schemaUserResponseItem).nullable();

export type UserRequestItem = z.infer<typeof schemaUserRequestItem>;
export type UserRequestList = z.infer<typeof schemaUserRequestList>;
export type UserRequestDelete = z.infer<typeof schemaUserRequestDelete>;
export type UserRequestUpdate = z.infer<typeof schemaUserRequestUpdate>;
export type UserRequestCreate = z.infer<typeof schemaUserRequestCreate>;

export type UserResponseItem = z.infer<typeof schemaUserResponseItem>;
export type UserResponseList = z.infer<typeof schemaUserResponseList>;
export type UserResponseDelete = z.infer<typeof schemaUserResponseDelete>;
export type UserResponseUpdate = z.infer<typeof schemaUserResponseItem>;
export type UserResponseCreate = z.infer<typeof schemaUserResponseItem>;

export const UserApi = {

  useCreateUser: () => {
    const queryClient = useQueryClient();
    return useMutation({
      mutationKey: ['user', 'create'],
      mutationFn: async (request: UserRequestCreate): Promise<UserResponseCreate> => {
        return await axiosClient.post('/user', request)
          .then(response => schemaUserResponseItem.parse(response.data));
      },
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: ['user', 'list'],
        });
      },
    });
  },

  useUpdateUser: () => {
    const queryClient = useQueryClient();
    return useMutation({
      mutationKey: ['user', 'update'],
      mutationFn: async (request: UserRequestUpdate): Promise<UserResponseUpdate> => {
        return await axiosClient.put('/user', request)
          .then( response => schemaUserResponseItem.parse(response.data));
      },
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: ['user', 'list'],
        });
      },
    });
  },

  useDeleteUsers: () => {
    const queryClient = useQueryClient();
    return useMutation({
      mutationKey: ['user', 'delete'],
      mutationFn: async (request: UserRequestDelete): Promise<UserResponseDelete> => {
        return await axiosClient.delete('/user', {
          params: request
        }).then( response => schemaUserResponseDelete.parse(response.data));
      },
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: ['user', 'list'],
        });
      },
    });
  },

  useGetUsers: (request: UserRequestList) => {
    return useQuery({
      queryKey: ['user', 'list', request],
      queryFn: async (): Promise<UserResponseList> => {
        schemaUserRequestList.parse(request);
        return await axiosClient.get('/users', {
          params: request
        }).then( response => schemaUserResponseList.parse(response.data));
      },
    });
  },

  useGetUser: (request: UserRequestItem) => {
    return useQuery({
      enabled: !!request.id,
      queryKey: ['user', 'item', request],
      queryFn: async (): Promise<UserResponseItem> => {
        schemaUserRequestItem.parse(request);
        return await axiosClient.get('/user', {
          params: request
        }).then( response => schemaUserResponseItem.parse(response.data));
      },
    });
  },
}
