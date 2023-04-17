function snakeToCamel(s: string): string {
	return s.replace(/(_\w)/g, (m) => m[1].toUpperCase());
}

function convertKeysToCamelCase(obj: any): any {
	if (Array.isArray(obj)) {
		return obj.map((v) => convertKeysToCamelCase(v));
	} else if (obj !== null && typeof obj === "object") {
		return Object.keys(obj).reduce(
			(result, key) => ({
				...result,
				[snakeToCamel(key)]: convertKeysToCamelCase(obj[key]),
			}),
			{}
		);
	} else {
		return obj;
	}
}

export default convertKeysToCamelCase;
