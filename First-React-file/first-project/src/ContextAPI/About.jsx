import { use } from "react";
import { biodata } from "./ContextAPI";
// import { useBioContext } from "./ContextAPI";
export const About = () => {
  // const newhook=true;
  // if(newhook){
  // const { myname, myage } = useBioContext();
  // }

  // <===========USE IS A REACT API WHICH CAN CALLED CONDITIONALLY
  // BUT USECONTEXT CAN'T CALLED CONDITIONALLY.

  const newhook = true;
  let myname, myage;

  myage;
  if (newhook) {
    ({ myname, myage } = use(biodata));
  }

  return (
    <>
      <h1 style={{ textAlign: "center" }}>
        About ==== ContextAPI PropDrilling Problem Solver
      </h1>

      <h1>
        About ====== My name is {myname} and I am {myage}
      </h1>
    </>
  );
};
