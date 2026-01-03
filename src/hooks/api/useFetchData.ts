import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getAuth } from "firebase/auth";
import { useGameContext } from "../../contexts";
import { apiService } from "../../services";
import { QueryKeys, QueryKeysType } from "../../types";

export function useFetchData<T>(
  keys: [keyof QueryKeys, ...QueryKeysType[]],
  url: string,
  params: Record<string, any> = {},
  enabled: boolean = true
) {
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

  const res = useQuery({
    queryKey: keys,
    staleTime: 5,
    enabled: enabled && !!userToken,
    queryFn: () => apiService.get(url, userToken, gameId, params),
  });

  const { data: resData } = res;

  if (resData) {
    return { ...res, data: resData.data as T };
  } else {
    return res;
  }
}
