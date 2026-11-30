import Card from "../components/Card.jsx";
import { useFetch } from "../Hooks/Data.js";
function Home() {
  const { data } = useFetch("https://fakestoreapi.com/products");
  console.log(data);
  return (
    <div className="mt-3 container d-flex flex-wrap gap-2">
      {data.length > 0 ? (
        data.map((item) => <Card product={item} />)
      ) : (
        <div> Data Not available </div>
      )}
    </div>
  );
}

export default Home;
