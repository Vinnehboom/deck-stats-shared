import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { getAuth } from "firebase/auth";
import { useGameContext } from "../../contexts";
import { apiService } from "../../services";
import { QueryKeys, QueryKeysType } from "../../types";

export function useDeleteData<T extends Record<string, any> | undefined>({
  keys,
  url,
  onSuccessCallback,
}: {
  keys: [keyof QueryKeys, ...QueryKeysType[]];
  url: string;
  onSuccessCallback?: (...args: any[]) => void;
}) {
  const queryClient = useQueryClient();
  const user = getAuth().currentUser;
  const [userToken, setUserToken] = useState<string>("");
  const { gameId } = useGameContext();

  useEffect(() => {
    const getToken = async () => {
      if (user) {
        const idToken = await user.getIdToken();
        setUserToken(idToken);
      }
    };
    getToken();
  }, [user]);

  return useMutation({
    mutationFn: (data: T) => apiService.delete(url, userToken, gameId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: keys });
      if (onSuccessCallback) {
        onSuccessCallback();
      }
    },
    onSettled: () => {
      queryClient.refetchQueries({ queryKey: keys });
    },
  });
}
