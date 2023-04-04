import { User } from "@/interfaces/User";
import { useMe } from "@/services";
import { createContext, useContext } from "react";

type AuthContextType = {
	me: User | null;
	login: (email: string) => Promise<void>;
	logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
	me: null,
	login: async () => {
		return;
	},
	logout: async () => {
		return;
	},
});

export const useAuthContext = () => useContext(AuthContext);

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
	const { data, isLoading, error } = useMe();

	return (
		<AuthContext.Provider
			value={{
				me: data,
				login: () => Promise.resolve(),
				logout: () => Promise.resolve(),
			}}
		>
			{children}
		</AuthContext.Provider>
	);
};

export { AuthContext, AuthProvider };
