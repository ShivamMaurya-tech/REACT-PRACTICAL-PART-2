import React from "react";
import { UseCallBackHook } from "./Memo/UseCallBackHook";
// import { ContactForm } from "./RegistrationForm/ContactForm";
// import { ReactEffect } from "../Hooks/Effect";
// import { PokemanProject } from "../Hooks/Pokemanproject";
// import { Useref } from "../Hooks/UncontrolledUseref/UncontrolledUsererf";
// import { ForwardRef } from "../Hooks/UseRefUncontrolled/ForwardRef";
// import { UseId } from "../Hooks/UseRefUncontrolled/UseId";
// import { PropDrillingParentComponent } from "./PropDrilling/PropDrilling";
// import { ContextApiBioProvider } from "./ContextAPI/ContextAPI";
// import { Home } from "./ContextAPI/Home";
// import { About } from "./ContextAPI/About";
// import { DarkLight, ThemeProvider } from "./ContextAPI/DarkLight";
// import { UseReducerComponent } from "./ContextAPI/UseReducer";
// import { ReactMemo } from "./Memo/ReactMemo";
// import { UseMemoParentComponent } from "./Memo/UseMemo";

// import { Registration } from "./RegistrationForm/Registrationform";
// import { LoginForm } from "./RegistrationForm/LoginForm";
// import { NetflixSeriesCard, Header, Footer } from "./NetflixSeriesCard";
// import { ShortCircuitEvaluation } from "./Short-circuit-evaluation";
// import { HooksChallenge } from "./HooksChallenge";

export const App = () => {
  // return <h1>Hello, World!</h1>

  // Syntax:-React.createElement('type',props,"input");
  // Props Means;- It states  as attributes(class name) in html named as props
  /* // For Example:-<h1 class=name> </h1> */
  // Props called as name.
  /* // console.log(React.createElement('h1',{name:"vinod"},"Hello ,Shivam Maurya")); */

  return (
    <React.Fragment>
      {/* // <div> */}
      {/* React.createElement('h1',null,"Hello ,Shivam Maurya"); */}
      {/* <Header></Header> */}
      {/* <NetflixSeriesCard></NetflixSeriesCard> */}
      {/* <ShortCircuitEvaluation></ShortCircuitEvaluation> */}
      {/* <hr /> */}
      {/* <NetflixSeriesCard></NetflixSeriesCard> */}
      {/* // </div> */}
      {/* <Footer></Footer> */}

      {/* <HooksChallenge></HooksChallenge> */}
      {/* <Registration></Registration> */}
      {/* <LoginForm></LoginForm> */}

      {/* <ContactForm></ContactForm> */}
      {/* <ReactEffect></ReactEffect> */}

      {/* <PokemanProject></PokemanProject> */}

      {/* <Useref></Useref> */}
      {/* <ForwardRef></ForwardRef> */}
      {/* <UseId></UseId> */}

      {/* <PropDrillingParentComponent></PropDrillingParentComponent> */}

      {/* <ContextApiBioProvider>
        <Home />
        {/*  //children represented here Home */}
      {/* <About /> */}
      {/* </ContextApiBioProvider> */}

      {/* <ThemeProvider>
        <DarkLight></DarkLight>
      </ThemeProvider> */}

      {/* <UseReducerComponent></UseReducerComponent> */}
      {/* <ReactMemo></ReactMemo> */}

      {/* <UseMemoParentComponent></UseMemoParentComponent> */}

      <UseCallBackHook></UseCallBackHook>
    </React.Fragment>
  );
};

console.log(React.createElement("h1", null, "Hello ,Shivam Maurya"));

// props: {children: 'Hello ,Shivam Maurya'}

// Note:-
// ? return :----------------->
// 1. If you want to return multiple element then you need
// to use parenthesis .

// 2.if you are having a void elements means there is no any
// closing tag such as <img> tag just like </img>

// 3.React.fragment:- It states that no extra div will be
// visible when we use React.fragment or (<>,</>) symbols .

// 4. Dynamic value:-we use curly bracets to pass
// dynamic value such as declaring before return and after function has mentioned just as in below
// example.

// 4.1-> Expression===>{1+2+3} output will be 6.
// 4.2->Function===> it can be  pass as dynamic value.
// 4.3->Variables==> It can also be pass .

// Conditional Statement:-
// for example:-(age>-18) ? "Watch Now " :"Not Available";

// Component Named always start with capital letters because when we want to render in main.jsx then you need it.
