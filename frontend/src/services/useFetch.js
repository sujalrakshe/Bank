
import { useEffect, useState } from 'react';
import api from './api';

export default function useFetch(url) {
  const [state, setState] = useState({
    data: null,
    loading: true,
    error: null
  });

  useEffect(() => {
    let live = true;

    api.get(url)
      .then((response) => {
        console.log(`API Success: ${url}`, response.data);

        if (live) {
          setState({
            data: response.data.data,
            loading: false,
            error: null
          });
        }
      })
      .catch((error) => {
        console.error(`API Error: ${url}`, {
          message: error.message,
          status: error.response?.status,
          response: error.response?.data
        });

        if (live) {
          setState({
            data: null,
            loading: false,
            error: error.response?.data?.message ||
              error.message
          });
        }
      });

    return () => {
      live = false;
    };
  }, [url]);

  return state;
}
