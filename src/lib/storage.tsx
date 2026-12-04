export const readStoredCart = (key: string): string | null => {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
};

export const writeStoredCart = (key: string, value: string): void => {
  try {
    if (window.localStorage.getItem(key) !== value) {
      window.localStorage.setItem(key, value);
    }
  } catch (error) {
    console.log(error);
  }
};
