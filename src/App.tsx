import { ToastContainer } from "react-toastify";
import Header from "./components/Header";
import Myrouters from "./router/Myrouters";
import { Auth } from "./utils/AuthContext";

const App = () => {
  return (
    <Auth>
      <Header/>
      <Myrouters />
      <ToastContainer />
    </Auth>
  );
};

export default App;
