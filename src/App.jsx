import './App.css'
import {Route, Routes} from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Profile from "./pages/Profile.jsx";
import Article from "./pages/Article.jsx";
import Articles from "./pages/Articles.jsx";
import Layout from "./pages/Layout.jsx";
import NotFound from "./pages/NotFound.jsx";
import MyPage from "./pages/MyPage.jsx";
import Login from "./pages/Login.jsx";

function App() {

  return (
      <div>
        <Routes>
          <Route element={<Layout/>}>
            <Route path="/" element={<Home/>}/>
            <Route path="/about" element={<About/>}/>
            <Route path="/profile/:username" element={<Profile/>}/>
          </Route>
          <Route path="/articles" element={<Articles/>}>
            <Route path=":id" element={<Article/>}/>
          </Route>
          <Route path="/login" element={<Login/>}/>
          <Route path="/mypage" element={<MyPage/>}/>
          <Route path="*" element={<NotFound/>}/>
        </Routes>
      </div>
  )
}

export default App
