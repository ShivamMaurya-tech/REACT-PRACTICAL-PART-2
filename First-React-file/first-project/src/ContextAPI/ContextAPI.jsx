/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext } from "react";
// step 1
export const biodata = createContext();
// step2
export const ContextApiBioProvider = ({ children }) => {
  const myname = "Shivam Maurya";
  const myage = 20;
  console.log(children);
  return (
    <>
      <biodata.Provider value={{ myname, myage }}>{children}</biodata.Provider>
    </>
  );
};

// 1.Context API =======> It defines that it doesn't pass value at every level from parent to greatgrandchild
// It directly transfer the data to the greatgrandchild from parent without any problem.

// 2.createcontext() is like a wearhouse.

// 3.Children Denotes here Home.

// 4.value will be in DOUBLE PARENTHESIE FOR MUltiple data.

// 5 Why use Context API?

// Without Context API (Prop Drilling):

// Parent
//    │
//    ▼
// Child
//    │
//    ▼
// GrandChild
//    │
//    ▼
// GreatGrandChild

// 6. <=============>CUSTOM HOOKS<=================>

export const useBioContext = () => {
  const context = useContext(biodata);
  return context;
};
