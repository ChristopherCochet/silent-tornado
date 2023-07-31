import { User } from "@/interfaces/User";
import clientSideFetch from "@/utils/clientSideFetch";

export const updateMe = async (userId: string, data: Partial<User>) => {
  const response = await clientSideFetch({
    url: `/user/${userId}`,
    options: {
      method: "PUT",
      data: JSON.stringify(data),
      withCredentials: true,
    },
  });
  const user = (await response.data) as User;
  return user;
};
