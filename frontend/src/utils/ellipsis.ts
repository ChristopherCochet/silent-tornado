export function ellipsis(str: string, maxLength = 20): string {
  if (str.length > maxLength) {
    return str.substring(0, maxLength - 3) + "...";
  } else {
    return str;
  }
}
