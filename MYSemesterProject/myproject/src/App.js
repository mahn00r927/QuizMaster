import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Main } from "./Main";
import { LogIn } from "./Pages/Login.js";
import { Guidlines } from "./Pages/Guides.js";
import { Category } from "./Pages/Category.js";
import { SignUp } from "./Pages/SignUp.js";
import { SubCategory } from "./Pages/SubCoding.js";
import { Maths } from "./Quiz/Maths.js";
import QuizApp from "./Quiz/Grammar.js";
import GK_Quiz from "./Quiz/Gk.js";
import Cpp_Quiz from "./Quiz/Cpp.js";
import Java_Quiz from "./Quiz/Java.js";
import HTMLQuiz from "./Quiz/HTML.js";
import CSSQuiz from "./Quiz/CSS.js";
import About from "./Pages/About.js";
import Help from "./Pages/Help.js";
import Contact from './Pages/Contact.js'
function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Main />}></Route>
          <Route path="/login" element={<LogIn />}></Route>
          <Route path="/guides" element={<Guidlines />} />
          <Route path="/category" element={<Category />} />
          <Route path="/grammar" element={<QuizApp />} />
          <Route path="/gk" element={<GK_Quiz />} />
          <Route path="/cpp" element={<Cpp_Quiz />} />
          <Route path="/java" element={<Java_Quiz />} />
          <Route path="/subCoding" element={<SubCategory />} />
          <Route path="/html" element={<HTMLQuiz />} />
          <Route path="/css" element={<CSSQuiz />} />
          <Route path="/math" element={<Maths />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/about" element={<About />} />
          <Route path="/help" element={<Help />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
