import { User } from "@/interfaces/User";
import serverSideFetch from "@/utils/serverSideFetch";
import { cache } from "react";

export const getMe = cache(async (): Promise<User | undefined> => {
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
});
