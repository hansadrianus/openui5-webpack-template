export function getByPath(source, path) {
  if (!path) {
    return source;
  }

  return path
    .replace(/\[(\d+)\]/g, ".$1")
    .split(".")
    .filter(Boolean)
    .reduce((value, key) => {
      if (value == null) {
        return undefined;
      }

      return value[key];
    }, source);
}
