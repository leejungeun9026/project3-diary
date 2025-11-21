import React from 'react'
import { useSearchParams } from 'react-router-dom'
import Button from '../components/Button';

function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  console.log(searchParams.get("sort"))
  return (
    <div>Home
      <Button text={"기본버튼"} onClick={() => alert("기본버튼")}></Button>
      <Button text={"긍정버튼"} type={"positive"} onClick={() => alert("긍정버튼")}></Button>

    </div>
  )
}

export default Home