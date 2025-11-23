import Editor from "../components/Editor";

const Home = () => {
  return (
    <div>
      <Editor onSubmit={()=>{alert("버튼을 클릭함")}} />
    </div>
  );
};

export default Home;
