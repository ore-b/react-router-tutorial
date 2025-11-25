import {NavLink, Outlet} from "react-router-dom";

const Articles = () => {

  const activeStyle = {
    color: "green",
    fontSize: 21,
  }

  return (
      <div>
        {/* 여기 자리에 자식 라우트 컴포넌트가 바뀌어가며 들어옴 */}
        <Outlet/>
        <ul>
          <li>
            <NavLink to="/articles/1"
                     style={({isActive}) =>
                         (isActive ? activeStyle : undefined)}>게시글1</NavLink>
          </li>
          <li>
            <NavLink to="/articles/2"
                     style={({isActive}) =>
                         (isActive ? activeStyle : undefined)}>게시글2</NavLink>
          </li>
          <li>
            <NavLink to="/articles/3"
                     style={({isActive}) =>
                         (isActive ? activeStyle : undefined)}>게시글3</NavLink>
          </li>
        </ul>
      </div>
  );
};

export default Articles;