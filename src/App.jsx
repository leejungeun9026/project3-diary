import { Route, Routes } from "react-router-dom"
import Diary from "./pages/Diary"
import Home from "./pages/Home"
import New from "./pages/New"
import Edit from "./pages/Edit"
import Header from "./components/Header"
import Button from "./components/Button"

function App() {

  return (
    <div className="App">
      <Header title={"홈"} leftChild={<Button text={"왼쪽"} />} rightChild={<Button text={"오른쪽"} />} />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/new" element={<New />}></Route>
        <Route path="/diary/:id" element={<Diary />}></Route>
        <Route path="/edit" element={<Edit />}></Route>
      </Routes>
    </div>
  )
}

export default App
