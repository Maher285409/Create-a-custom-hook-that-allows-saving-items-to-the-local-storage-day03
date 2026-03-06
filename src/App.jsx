import useLocalStorage from "./useLocalStorage";

function App() {

  const [name, setName] = useLocalStorage("username", "");

  return (
    <div>
      <h2>Local Storage Hook Example</h2>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />

      <p>Hello {name}</p>
    </div>
  );
}

export default App;