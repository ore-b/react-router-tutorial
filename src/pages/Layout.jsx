import {Outlet, useNavigate} from "react-router-dom";

const Layout = () => {

  const navigate = useNavigate();

  const goBack = () => {
    //이전 페이지로 이동
    navigate(-1);
  };

  const goArticles = () => {
    //"여기부터가 시작인 것처럼 만들어라 (뒤로가기 막기)"
    //로그인/로그아웃 페이지에서 자주씀
    navigate("/articles", {replace: true});
  };

  return (
      <div>
        <header style={{background: 'lightgray', padding: 16, fontSize: 24}}>
          <button onClick={goBack}>뒤로가기</button>
          <button onClick={goArticles}>게시글 목록</button>
        </header>
        <main>
          {/* 여기 자리에 자식 라우트 컴포넌트가 바뀌어가며 들어옴 */}
          <Outlet/>
        </main>
      </div>
  );
}

export default Layout;