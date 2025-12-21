// import logo from "./logo.svg";
import "./App.css";
// import FirstComponent from "./first";
import HeaderComponent from "./header";
import PostComponent from "./post";
import SideComponent from "./side";
function App() {
  return (
    <div className="App">
      {/*{" "}
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <FirstComponent />
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>{" "}
      */}
      <HeaderComponent />
      <div className="main" style={{}}>
        <div style={{ width: "100%" }}>
          <PostComponent
            title="hellow abdou"
            secondeTitle={"abdouuuuuuu"}
            content={"hhhhh"}
          />
          <PostComponent
            title="barcelon spain "
            secondeTitle={"messi  "}
            content={"visca barca "}
          />
          <PostComponent title="slm knc" content={"54545458512"} />
        </div>

        <SideComponent />
      </div>
    </div>
  );
}

export default App;
