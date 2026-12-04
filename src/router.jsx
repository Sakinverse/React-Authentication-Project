import {
  createRoutesFromElements,
  createBrowserRouter,
  Route,
} from "react-router-dom";
import App from "./App";
import Home from "./pages/Home";
import Login from "./pages/Login";


const router = createBrowserRouter(
  createRoutesFromElements(
   <>
    <Route path="/" element={<App></App>}></Route>
    <Route path="/home" element={<Home></Home>}></Route>
    <Route path="/login" element={<Login></Login>}></Route>
   </>
  )
);

export default router