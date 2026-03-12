import { Outlet, useParams } from "react-router-dom";
import Footer from "./components/footer";
import Header from "./components/header";
import LightBox from "./components/lightbox";
import MicroContext from "./context/MicroContext";
import { getSiteContent } from "./site-data";

const RootLayout = () => {
  const { page } = useParams();
  const { currentPage, data, content } = getSiteContent(page);

  return (
    <MicroContext.Provider value={{ currentPage, data, content }}>
      <LightBox />
      <div className="page-wrapper">
        <Header />
        <Outlet />
        <Footer />
      </div>
    </MicroContext.Provider>
  );
};

export default RootLayout;
