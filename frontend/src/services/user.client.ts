import { User } from "@/interfaces/User";
import clientSideFetch from "@/utils/clientSideFetch";

export interface AcceptInviteInput {
  inviteCode: string;
  email: string;
  name: string;
}

export const updateMe = async (userId: string, data: Partial<User>) => {
  const response = await clientSideFetch({
    url: `/users/${userId}`,
    method: "PUT",
    data: JSON.stringify(data),
    withCredentials: true,
  });
  const user = (await response.data) as User;
  return user;
};

export const logout = async (): Promise<any> => {
  const response = await clientSideFetch({
    url: `/users/logout`,
    method: "POST",
    withCredentials: true,
  });
  return response.data;
};

export const acceptInvite = async (data: AcceptInviteInput): Promise<any> => {
  const response = await clientSideFetch({
    url: `/users/accept-invite`,
    data: JSON.stringify(data),
    method: "POST",
    withCredentials: true,
  });
  return await response.data;
};
