import Counter from "./Counter";
import useFetch from "./useFetch";
import { useCounterStore } from "./useCounterStore";

export default function App() {
  const count = useCounterStore((state) => state.count)
  const { data, loading, error } = useFetch(
    `https://jsonplaceholder.typicode.com/posts/${count}`
  );

  return (
    <div>
      <h1>React Hooks & Custom Hook 예제</h1>
      <Counter />
      <div>
        {loading && <p>로딩 중...</p>}
        {error && <p>에러 발생!</p>}
        {data && (
          <div>
            <h2>{data.title}</h2>
            <p>{data.body}</p>
          </div>
        )}
      </div>
    </div>
  );
}

