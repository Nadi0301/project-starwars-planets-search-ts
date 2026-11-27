import { useState, useEffect } from 'react';

type FetchFunction = () => Promise<any>;
type UseFetchReturn = {
  data: any;
  isLoading: boolean;
};
export default function useFetch(
  fetchFunction: FetchFunction,
): UseFetchReturn {
  const [data, setData] = useState<any>([]);
  const [loading, setLoading] = useState<boolean>(true);
  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetchFunction();
        setData(response);
      } catch (error) {
        console.error('Error fetching data:', error);
        console.error('Erro de fetch', error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [fetchFunction]);
  return { data, isLoading: loading };
}
