import convertKeysToSnakeCase from "./camelToSnakeCase";
import customFetch from "./customFetch";

interface MutateFetchOptions extends RequestInit {
	data?: any;
}

const mutateFetch = async (url: string, options?: MutateFetchOptions) => {
	if (options?.data) {
		const body = JSON.stringify(convertKeysToSnakeCase(options.data));
		// If we have data in the options, we need to remove the body from the options
		options = { ...options, body };
	}

	// Add the content type header if it doesn't exist
	if (!options?.headers?.["Content-Type"]) {
		options = {
			...options,
			headers: {
				...options?.headers,
				"Content-Type": "application/json",
			},
		};
	}

	return customFetch(url, options);
};

export default mutateFetch;
