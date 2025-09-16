import type { IUserData } from "../../interfaces";
import "./index.scss";

type TProps = {
  user: IUserData
};

const UserDetail = ({ user }: TProps) => {
  return (
    <div className="user-detail-page">
      <div className="user-card">
        <img
          src={user.avatar || "https://via.placeholder.com/120"}
          alt={user.name}
          className="user-card__avatar"
        />

        <p className="user-card__email">{user.name}</p>

        <div className="user-card__info">
          <p>
            <strong>Password:</strong> {user.password}
          </p>
        </div>
        <div className="user-card__info">
          <p>
            <strong>Full Name:</strong> {user.fullname}
          </p>
        </div>

        <button className="user-card__button">Edit Profile</button>
      </div>
    </div>
  );
};

export default UserDetail;
