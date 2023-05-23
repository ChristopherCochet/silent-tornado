const customFetch = async (url: string, options?: Partial<RequestInit>) => {
	return fetch(url, options)
		.then(async (response) => {
			if (response.ok) {
				return await response.json();
			} else {
				throw new Error(`HTTP error! status: ${response.status}`);
			}
		})
		.catch((error) => {
			console.error(error);
			throw error;
		});
};

export default customFetch;
