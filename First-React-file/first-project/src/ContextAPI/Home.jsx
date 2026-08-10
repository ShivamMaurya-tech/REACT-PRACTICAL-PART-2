import { useBioContext } from "./ContextAPI";
export const Home = () => {
  const { myname, myage } = useBioContext();
  return (
    <>
      <h1 style={{ textAlign: "center" }}>
        ContextAPI PropDrilling Problem Solver
      </h1>

      <h1>
        My name is {myname} and I am {myage}
      </h1>
    </>
  );
};
