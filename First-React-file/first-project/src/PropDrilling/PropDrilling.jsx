// PropDrilling Means :-  passing data parent to greatgrandchild through child to subchild and subchild to greatgrandchild.
// [Parent----child----subchild-----greatgrandchild]
export const PropDrillingParentComponent = () => {
  return (
    <>
      <h1 style={{ textAlign: "center" }}>Hello PropDrillingParentComponent</h1>
      <ChildComponent data="React_js" />
    </>
  );
};

const ChildComponent = (props) => {
  return (
    <>
      <h1>ChildComponent</h1>
      <GrandChildComponent data={props.data} />
    </>
  );
};

const GrandChildComponent = (props) => {
  return (
    <>
      <h1>Grandchildcomponent</h1>
      <GreatGrandChildComponent data={props.data} />
    </>
  );
};

const GreatGrandChildComponent = (props) => {
  return (
    <>
      <h1>Greatgrandchild:{props.data}</h1>
      {/* <GreatGrandChildComponent data={props.data} /> */}
    </>
  );
};
