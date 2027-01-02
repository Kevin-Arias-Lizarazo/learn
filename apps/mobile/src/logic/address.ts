const isWhole = (part: string) => {
  try {
    decodeURIComponent(part);
    return true;
  } catch {
    return false;
  }
};

/** An address whose broken % are only signs: the screen it is for says that it does not exist. */
export const wholePath = (path: string) =>
  path
    .split(/([/?&=#])/)
    .map((part) => (isWhole(part) ? part : part.replace(/%/g, "%25")))
    .join("");
