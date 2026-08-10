import { useNavigate, useRouteError } from "react-router-dom";

export const Error = () => {
  const handleGoBack = () => {
    navgate(-1);
  };
  const errorhook = useRouteError();
  const navgate = useNavigate();
  console.log(errorhook);
  return (
    <>
      <h1>Boka Galat Likhe ho phirse check kro error hai 404 error</h1>
      <button onClick={handleGoBack}>GoBackButton</button>
    </>
  );
};

// USENAVIGATE IS A REACT ROUTER DOM FUNCTIONALITY WHERE IT RETURNS THE FUCNTION.
