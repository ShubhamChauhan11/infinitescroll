import axios from "axios";
import { useEffect, useState } from "react";

export const useFetchData = ({ query, pageNo }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(false);
  let cancel;
  useEffect(() => {
    setData([]);
  }, [query]);
  useEffect(() => {
    setLoading(true);
    axios({
      method: "GET",
      url: "http://openlibrary.org/search.json",
      params: { q: query, page: pageNo },
      cancelToken: new axios.CancelToken((c) => (cancel = c)),
    })
      .then((res) => {
        setLoading(false);
        console.log("res is", res);
        setHasMore(res.data.docs.length > 0);
        setData((prev) => [
          ...new Set([...prev, ...res.data.docs.map((b) => b.title)]),
        ]);
      })
      .catch((err) => {
        if (axios.isCancel(err)) return;
        console.log("errr is", err);
      });
    return () => cancel();
  }, [query, pageNo]);

  return { data, loading, hasMore };
};
