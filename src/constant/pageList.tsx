import type { ReactNode } from "react";
import Home from "../Modules/Home/View/Home";
import AllProducts from "../Modules/Dashboard/View/AllProducts";
import EditProduct from "../Modules/Dashboard/View/EditProduct";
import AddNewProduct from "../Modules/Dashboard/View/AddNewProduct";
import Login from "../Modules/Login/View/Login";
import Profile from "../Modules/Profile/View/Profile";
import ProfileSetting from "../Modules/Profile/View/ProfileSetting";

interface IPage {
  id: string;
  title: string;
  path: string;
  elemet: ReactNode;
  is_visible: boolean;
  for_header: boolean;
  for_token: boolean;
}
const pageList: IPage[] = [
  {
    id: "home",
    title: "Home",
    path: "/",
    elemet: <Home/>,
    is_visible: true,
    for_header: true,
    for_token: false,
  },
  {
    id: "products",
    title: "products",
    path: "/products",
    elemet: <AllProducts/>,
    is_visible: true,
    for_header: true,
    for_token: true,
  },
  {
    id: "add-products",
    title: "Add new product",
    path: "/add-product",
    elemet: <AddNewProduct />,
    is_visible: true,
    for_header: true,
    for_token: true,
  },
  {
    id: "edit-product",
    title: "Edit Product",
    path: "/edit-product/:id",
    elemet:<EditProduct/>,
    is_visible: true,
    for_header: false,
    for_token: true,
  },
  {
    id: "profile",
    title: "Profile",
    path: "/profile",
    elemet: <Profile />,
    is_visible: true,
    for_header: false,
    for_token: true,
  },
  {
    id: "profileSetting",
    title: "ProfileSetting",
    path: "/setting",
    elemet: <ProfileSetting />,
    is_visible: true,
    for_header: false,
    for_token: true,
  },
  {
    id: "login",
    title: "Login",
    path: "/login",
    elemet: <Login />,
    is_visible: true,
    for_header: false,
    for_token: false,
  },

];

export default pageList;
