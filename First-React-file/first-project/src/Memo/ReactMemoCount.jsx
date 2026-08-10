import React, { useRef } from "react";

const ReactMemoCount = () => {
  const rendercount = useRef(0);
  // console.log(rendercount.current);
  return (
    <>
      <h1>
        Nothing changed here but i have now rendered :{rendercount.current++}{" "}
        time(s)
      </h1>
    </>
  );
};

export default React.memo(ReactMemoCount);
// REACT.MEMO====> IT(child) DOESN'T RENDERED TOGETHER WITH THE PARENTS IT RENDEREDS WHEN
// IT REQUIRED MOST.
