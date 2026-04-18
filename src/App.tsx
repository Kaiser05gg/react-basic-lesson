import "./App.css";

function App() {
  const hello = "hello world!!!";
  const list = [1, 2, 3, 4, 5];
  const flg = true;

  return (
    <>
      <h1 className="red">{hello}</h1>

      {flg === true ? <p>Trueです</p> : <p>Falseです</p>}
      {flg === true && <p>True!!!</p>}
      {list.map((num) => (
        <p>{num}</p>
      ))}
    </>
  );
}

export default App;
