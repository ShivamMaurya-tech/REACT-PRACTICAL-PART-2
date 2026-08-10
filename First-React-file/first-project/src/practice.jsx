
export const Practice=()=>{
     
const students=[];
console.log(students.length && "No data Available")
console.log(Boolean(students.length))  //output->true if array contains element  and false for empty array  
                                    
    return (
        <>
         <h1>Interview Question</h1>
        <h1>{students.length && "No data Available"}</h1>
          {/* //when array is empty then value will be (0)  and Boolean comes out false  */}
    {/* If array contains element then value will be  -> "No data Available"*  and Boolean comes out true */}
        <p> No of students:{students.length}</p>

</>

    )
     
}



// Import and Export --------------->

// There are 3 types of Import and Export
//   1. Default Export and Import
//   2.Named Export And Import
//   3. Mixed Export and Imports





// Important Notes About Import and Export===========>
    // 2.Named Export And Import===> when you use named Export and import then you need to placed in between of curly bracets and
//  1. Default Export and Import===> when you use this then use in last export default and function name.