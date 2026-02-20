import { useState, useEffect } from "react";
import Card from "../components/Card";
import Button from "../components/Button";

function ListPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = () => {
    setLoading(true);
    setError(null);

    setTimeout(() => {
      try {
        const data = ["чтото 1", "блаблабла 2", "бебебе 3"];
        setItems(data);
        setLoading(false);
      } catch (err) {
        setError("ошибка загрузки данных");
        setLoading(false);
      }
    }, 1000);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <h1>список всех элементов</h1>

      {loading && <p>загрузка....</p>}
      {error && <p>{error}</p>}

      {!loading &&
        items.map((item, index) => (
          <Card key={index} title={item} />
        ))}

      <Button text="обновить данные" onClick={fetchData} />
    </div>
  );
}

export default ListPage;