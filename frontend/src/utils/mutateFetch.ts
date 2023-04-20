import convertKeysToSnakeCase from "./camelToSnakeCase";
import convertKeysToCamelCase from "./snakeToCamelCase";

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

	return fetch(url, options)
		.then(async (response) => {
			if (response.ok) {
				const obj = await response.json();
				return convertKeysToCamelCase(obj);
			} else {
				throw new Error(`HTTP error! status: ${response.status}`);
			}
		})
		.catch((error) => {
			console.error(error);
			throw error;
		});
};

export default mutateFetch;
