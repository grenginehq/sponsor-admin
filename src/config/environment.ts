export const getApi = () => {
  return `http://localhost:8000`;
};

export const getApiEndpoint = (endpoint: string) => {
  return `${getApi()}/${endpoint}`;
};
