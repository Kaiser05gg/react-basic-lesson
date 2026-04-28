import { useParams } from "react-router-dom";

export const Page = () => {
  const { id } = useParams<{ id: string }>();
  return (
    <>
      <h2>サンプルページ{id}</h2>
    </>
  );
};
