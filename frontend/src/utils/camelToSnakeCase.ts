const camelToSnakeCase = (str: string) => {
	return str.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
};

function convertKeysToSnakeCase(obj: any): any {
	if (Array.isArray(obj)) {
		return obj.map((v) => convertKeysToSnakeCase(v));
	} else if (obj !== null && typeof obj === "object") {
		return Object.keys(obj).reduce(
			(result, key) => ({
				...result,
				[camelToSnakeCase(key)]: convertKeysToSnakeCase(obj[key]),
			}),
			{}
		);
	} else {
		return obj;
	}
}

export default convertKeysToSnakeCase;
