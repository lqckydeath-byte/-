import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Главная страница</h1>
      <p>всем привет я эмирхан</p>

      <Button
        text="Перейти к списку"
        onClick={() => navigate("/list")}
      />
    </div>
  );
}

export default Home;