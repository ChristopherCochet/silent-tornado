import { User } from "@/interfaces/User";
import enhancedFetch from "@/utils/enhancedFetch";

export const getMe = async (): Promise<User | undefined> => {
  try {
    const response = await enhancedFetch({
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
