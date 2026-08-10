
export const NetflixSeriesCard=()=>{
  const sumarry="Crown webseries is a good and aesthetic series";
      const rating=4.3;
      const genre=()=>{
      const Genre="romcome"
       return Genre;
      }
let age=17;
      const restriction=(age>=18?"Watch Now":"Not available");
      
  return(
   

    <div>

      <div>
        <img src="Crown.png" alt="add image" height="40%" width="40%"/>
      </div>
      
      <h1>
        Summary:{sumarry};
        </h1>
      <h2>
        rating:{rating};
      </h2>
<h3>Genre:{genre()}</h3>
<button>{restriction}</button>
    </div>
  );
}

// export default  NetflixSeriesCard;
console.log(NetflixSeriesCard);





export const Footer=()=>{
    return "Copyright @ShivamMaurya";
}


export const Header=()=>{
    return <h1>Netflix Card</h1>
}



