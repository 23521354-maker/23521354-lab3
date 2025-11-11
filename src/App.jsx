

import UserProfile from './UserProfile';
import Counter from './Counter';
import Login from './Login';
import Card from './Card';
import Accordion from './Accordion';
import avatarImg from './assets/image.png';
import avatarImg2 from './assets/meme.jpg';

function App() {
  const user1 = {
    name: 'Hoàng Sơn',
    email: 'hoangphananhson2@gmail.com',
    avatarUrl: avatarImg,
    imageSize: 90,
  };
  const user2 = {
    name: 'Hoàng',
    email: '23521354@gm.uit.edu.vn',
    avatarUrl: avatarImg2,
    imageSize: 90,
  };
  return (
    <>
      <Login />
      <Counter />
      <div style={{ display: 'flex', justifyContent: 'center', gap: 32 }}>
        <Card title="Profile: Hoàng Sơn">
          <UserProfile userData={user1} />
        </Card>
        <Card title="Profile: Hoàng (UIT)">
          <UserProfile userData={user2} theme="dark" />
        </Card>
      </div>
      <Accordion />
    </>
  );
}

export default App;

