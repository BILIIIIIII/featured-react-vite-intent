import { BrowserRouter, Route, Routes } from "react-router-dom";
import WelcomePage from "@/pages/welcome";
import Footer from "@/shared/widgets/Footer";

const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default Router;
