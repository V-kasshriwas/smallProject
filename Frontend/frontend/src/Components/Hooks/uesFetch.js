

import { useEffect, useState } from "react";

const useFetch = (url, option = {}) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("function has been called")
    let cancelled = false; 
    const fetchData = async () => {
      try {
        const res = await fetch(url, {
          method: option.method || "GET",
          headers: { "Content-type": "application/json", ...option.headers },
          body: option.body ? JSON.stringify(option.body) : null,
        });
        const json = await res.json();
        if (!cancelled) setData(json);
      } catch (err) {
        if (!cancelled) setError(err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchData();

    return () => {
      cancelled = true;
    };
  }, [url]);

  return { data, error, loading };
};

export default useFetch;
