import { useEffect, useState } from "react";
import Card from "./components/card";
import SearchBar from "./components/searchBar";
import ProductPage from "./components/productPage";
import "./App.css";

function App() {
  let [data, setData] = useState([]);
  let [search, setSearch] = useState('');

  let fetchData = async () => {
    let url = "https://fakestoreapi.com/products";

    try {
      let data = await fetch(url);
      let res = await data.json();
      setData(res);
    } catch (error) {
      console.error(error, "Error in Fetching Data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (data) {
      console.log("fetched Data:", data);
    }
  }, [data]);

  return (
    <div className="appContainer">
      <h1>Catalogue Browser</h1>
      <div className="mainContent">
        <SearchBar searchQuery={setSearch} />
        <ProductPage data={data} />
      </div>
    </div>
  );
}

export default App;
