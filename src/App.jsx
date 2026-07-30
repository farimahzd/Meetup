import Layout from "./components/layout/Layout";
import MainNavigation from "./components/layout/MainNavigation/MainNavigation";
import { Outlet } from "react-router";

export default function App() {
  return (
    <>
  
      <Layout>
        <Outlet />
    </Layout>
      
    </>
  );
}