

function Hello() {
  return (
    <>
      <h1> Book Name</h1>
      <h2> Book price</h2>
      <h3> Book Author</h3>
    </>
  );
}



export default function App() {
  return (
    <>
    <h1>Hello React</h1>
      <Hello />
      <Hello />
      <Hello/>
    </>
  );
}