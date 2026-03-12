import { Route, Routes } from "react-router-dom";
import Home from "./pages/home";
import Contact from "./pages/contact";
import Financing from "./pages/financing";
import Quote from "./pages/quote";
import Specials from "./pages/specials";
import Choose from "./pages/why-choose-us";
import RootLayout from "./RootLayout";
import LandingPage from "./pages/LandingPage";
import Product from "./pages/Product";
import MicroList from "./pages/MicroList";

function App() {
  return (
    <Routes>
      <Route index element={<MicroList />} />
      <Route path=":page" element={<RootLayout />}>
        <Route element={<Home />}>
          <Route index element={<LandingPage />} />
          <Route path="contact-us" element={<Contact />} />
          <Route path="specials" element={<Specials />} />
          <Route path="get-a-quote" element={<Quote />} />
          <Route path="financing" element={<Financing />} />
          <Route path="why-choose-us" element={<Choose />} />
          <Route path=":productPage" element={<Product />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
