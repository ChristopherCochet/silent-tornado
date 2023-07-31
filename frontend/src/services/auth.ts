import { User } from "@/interfaces/User";
import serverSideFetch from "@/utils/serverSideFetch";

export const getMe = async (): Promise<User | undefined> => {
  try {
    const response = await serverSideFetch({
      url: "/me",
      isProtected: true,
    });
    const user = (await response.data) as User;
    return user;
  } catch (error) {
    console.error(error);
    return undefined;
  }
};
