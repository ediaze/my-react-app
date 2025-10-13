import React from 'react';
import './UserProfile.css';

type User = {
  name: string;
  imageUrl: string;
  imageSize: number;
};

type Props = {
  user: User;
};

const UserProfile: React.FC<Props> = ({ user }) => {
  return (
    <section>
      <h1>{user.name}</h1>
      <img
        className="avatar"
        src={user.imageUrl}
        alt={'Photo of ' + user.name}
        style={{
          width: user.imageSize,
          height: user.imageSize
        }}
      />
    </section>
  );
};

export default UserProfile;