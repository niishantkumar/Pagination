import axios from 'axios';
import { React, useEffect, useState } from 'react'
import Pagination from './Components/Pagination';
import Grid from './Components/Grid';

function App() {

  const [currPage, setCurrPage] = useState(1);

  const [data, setData] = useState([]);
  let dataPerPage = 5;

  let totalPages = Math.ceil(data.length / dataPerPage);

  let lastIndex = currPage * dataPerPage;
  let firstIndex = lastIndex - dataPerPage;

  let content = data.slice(firstIndex, lastIndex);
  console.log(content)

  function getData() {
    axios.get(`https://dummyjson.com/products`)
      .then((res) => {
        console.log(res.data.products);
        setData(res.data.products);
      })
      .catch((err) => {
        console.log(err);
      })
  }

  useEffect(() => {
    getData();
  }, [])


  return (
    <div className='w-full flex flex-col items-center justify-center p-4'>
      <h1 className='font-semibold h-10 text-xl'>React Pagination</h1>

      <Grid content={content} />
      <Pagination totalPages={totalPages} currPage={currPage} setCurrPage={setCurrPage} />
    </div>
  )
}

export default App;