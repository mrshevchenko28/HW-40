import ControlledComponent from "./Components/ControlledComponent.jsx";
import UncontrolledComponent from "./Components/UncontrolledComponent.jsx";
import DataFetcher from "./Components/DataFetcher.jsx";

function App() { 
  return(
    <>
      <DataFetcher/>
      <ControlledComponent/>
      <UncontrolledComponent/>
    </>
  );
};
export default App;
