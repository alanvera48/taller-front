import axios, { AxiosHeaders } from 'axios';

const URL = 'http://localhost:3001/';

export const getTransactions = async () => {
  return await axios.get(URL);
};
