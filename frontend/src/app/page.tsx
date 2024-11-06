
import { redirect } from "next/navigation";

const Home = () => {
  return (
    <div>
      {redirect('login')}
    </div>
  );
}

export default Home;