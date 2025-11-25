import React from "react";
import {Link, useLocation, useSearchParams} from "react-router-dom";

const About = () => {

  /*현재 사용자가 보고 있는 페이지 정보*/
  const location = useLocation();

  const [searchParams, setSearchParams] = useSearchParams();
  const detail = searchParams.get("detail");
  const mode = searchParams.get("mode");

  const onToggleDetail = () => {
    /* 쿼리 파람을 바꾼다 */
    setSearchParams({mode, detail: detail === 'true' ? false : true});
  }

  const onIncreaseMode = () => {
    const nextMode = mode === null ? 1 : parseInt(mode) + 1;
    setSearchParams({mode: nextMode, detail});
  }

  return (
      <div>
        <h1>소개</h1>
        <p>리액트 라우터를 소개합니다</p>
        <p>쿼리스트링 : {location.search}</p>
        <p>detail : {detail}</p>
        <p>mode : {mode}</p>
        <button onClick={onToggleDetail}>Toggle Detail</button>
        <button onClick={onIncreaseMode}>mode +1</button>
        <p><Link to="/articles">게시글 목록</Link></p>
      </div>
  );
}

export default About;