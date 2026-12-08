const MAX_DB_INTEGER = 2147483647;


export const parseId = (id) => {
  const cleanId = Number(id);
    if (!Number.isInteger(cleanId) || cleanId <= 0 || cleanId > MAX_DB_INTEGER) {
    return null;
  }
  return cleanId;
};