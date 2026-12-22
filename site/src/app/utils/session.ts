/**
 * Прочитать данные вкладки
 */
export const readSession = <T>(key: string, maxAge?: number): T | undefined => {
  try {
    const value = sessionStorage.getItem(`ru-direct:${key}`);

    if (!value) return;

    const { data, time } = JSON.parse(value);

    if (!maxAge || Date.now() - time < maxAge) return data;
  } catch {
    return;
  }
};

/**
 * Сохранить данные до закрытия вкладки
 */
export const writeSession = (key: string, value: unknown) => {
  try {
    sessionStorage.setItem(
      `ru-direct:${key}`,
      JSON.stringify({ data: value, time: Date.now() }),
    );
  } catch {
    return;
  }
};
