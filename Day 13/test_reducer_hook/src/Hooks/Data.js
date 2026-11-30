import { useState, useEffect } from "react";
function useFetch(url) {
  const [data, setData] = useState([]);

  //   console.log("Hook");
  async function getData() {
    try {
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error("Error loading data");
      }
      const d = await res.json();
      setData(d);
    } catch (error) {
      console.log("Error loading data");
    }
  }

  useEffect(() => {
    // console.log("hello");
    // console.log(data);
    getData();
  }, []);
  return { data };
}

export { useFetch };
