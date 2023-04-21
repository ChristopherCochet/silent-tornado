import convertKeysToSnakeCase from "./camelToSnakeCase";
import customFetch from "./customFetch";

interface MutateFetchOptions extends RequestInit {
	data?: any;
}

const mutateFetch = async <T>(url: string, options?: MutateFetchOptions) => {
	if (options?.data) {
		const body = JSON.stringify(convertKeysToSnakeCase(options.data));
		// If we have data in the options, we need to remove the body from the options
		options = { ...options, body };
	}

	options = {
		...options,
		headers: { "Content-Type": "application/json", ...options?.headers },
	};

	return customFetch(url, options);
};

export default mutateFetch;
