import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { igdService, IgdRegistration } from '../services/igd.service';

const QUERY_KEY = 'igdRegistrations';

export const useGetIgdRegistrations = () => {
  return useQuery<IgdRegistration[]>({
    queryKey: [QUERY_KEY],
    queryFn: igdService.getAll,
  });
};

export const useGetIgdRegistrationById = (id: string) => {
  return useQuery<IgdRegistration>({
    queryKey: [QUERY_KEY, id],
    queryFn: () => igdService.getById(id),
    enabled: !!id,
  });
};

export const useCreateIgdRegistration = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: igdService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] });
    },
  });
};

export const useUpdateIgdRegistration = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IgdRegistration> }) => igdService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] });
    },
  });
};

export const useDeleteIgdRegistration = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: igdService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] });
    },
  });
};

export const useImportIgdRegistrations = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: igdService.importFile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEY] });
    },
  });
};
