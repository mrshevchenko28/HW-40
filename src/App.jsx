import ControlledForm from "./Components/ControlledForm.jsx";
import UncontrolledForm from "./Components/UncontrolledForm.jsx";
import DataFetcher from "./Components/DataFetcher.jsx";

function App() { 
  return(
    <>
      <DataFetcher/>
      <ControlledForm/>
      <UncontrolledForm/>
    </>
  );
};
export default App;
