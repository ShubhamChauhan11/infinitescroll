import { useCallback, useRef, useState } from "react";

import "./App.css";
import { useFetchData } from "./useFetchData";

function App() {
  const [value, setValue] = useState("");
  const [pageNumber, setPageNumber]= useState(1)
  const { data, loading, hasMore } = useFetchData({ query: value, pageNo: pageNumber });
   const observer = useRef()
  const lastBookElementRef = useCallback(
    (node) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();
      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setPageNumber((prevPageNumber) => prevPageNumber + 1);
        }
      });
      if (node) observer.current.observe(node);
    },
    [loading, hasMore]
  );
  console.log("data is", data);

  return (
    <>
      <input
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
        }}
      />
      {data.map((book, index) => {
        if (data.length === index + 1) {
          return (
            <div ref={lastBookElementRef} key={book}>
              {book}
            </div>
          );
        } else {
          return <div key={book}>{book}</div>;
        }
      })}
      <div>{loading && "Loading..."}</div>
    </>
  );
}

export default App;
