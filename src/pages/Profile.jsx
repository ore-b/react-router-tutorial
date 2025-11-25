import {useParams} from "react-router-dom";

const data = {
  velpert: {
    name: "김민준",
    desc: "리액트를 좋아하는 개발자"
  },
  gildong: {
    name: "홍길동",
    desc: "홍길동전 주인공"
  }
}

const Profile = () => {

  /* url 파라미터 받아오기*/
  const params = useParams();

  const profile = data[params.username];

  return (
      <div>
        <h1>사용자 프로필</h1>
        {
          profile ?
              (
                  <div>
                    <h2>{profile.name}</h2>
                    <p>{profile.desc}</p>
                  </div>
              ) :
              (<div>존재하지 않는 사용자</div>)
        }
      </div>
  );

}

export default Profile