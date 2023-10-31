import { User } from "@/interfaces/User";
import serverSideFetch from "@/utils/serverSideFetch";
import { cache } from "react";

export const getUsersByCompany = cache(
  async (): Promise<User[] | undefined> => {
    try {
      const response = await serverSideFetch({
        url: `/company/users`,
        isProtected: true,
      });
      const users = (await response.data) as User[];
      return users;
    } catch (error) {
      console.error(error);
      return undefined;
    }
  }
);
