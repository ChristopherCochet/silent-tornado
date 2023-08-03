function replacePlaceholders(
  translationString: string,
  props: Record<string, string>
): string {
  return translationString.replace(/{(.*?)}/g, (match, p1) => props[p1]);
}

export default replacePlaceholders;
