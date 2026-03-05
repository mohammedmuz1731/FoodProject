import {useEffect,useState} from "react";

function Meal() {
    const [mealdata, setMealdata] = useState([]);
    const [area, setArea] = useState("Indian");
    const [inputdata, setInputdata] = useState("");
    useEffect(()=>{
        const fetchMeal = async()=>{
            const api = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
            const data = await api.json();
            console.log(data);
            setMealdata(data.meals);
        };
        fetchMeal();
    
    },[area]);

    const submitHandler = async(e)=>{
      e.preventDefault();
      const api = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${inputdata}`);
            const data = await api.json();
            setMealdata(data.meals);


    }

  return (
    <>
    <div className="mx-auto text-center">
      <button onClick={() => setArea("I")} type="button" class="btn btn-outline-primary mx-3">Indian</button>
      <button onClick={() => setArea("Canadian")} type="button" class="btn btn-outline-warning   mx-3">Canadian</button>
      <button onClick={() => setArea("American")} type="button" class="btn btn-outline-success mx-3">American</button>
      <button onClick={() => setArea("Thai")} type="button" class="btn btn-outline-danger mx-3">Thai</button>
      <button onClick={() => setArea("British")} type="button" class="btn btn-outline-warning mx-3">British</button>
      <button onClick={() => setArea("Russian")} type="button" class="btn btn-outline-info mx-3">Russian</button>

    </div>

    <form onSubmit={submitHandler}>
      <input onChange={(e)=>setInputdata(e.target.value)} id="search-box" type="text" placeholder="Search for a meal..."></input>
    </form>
      {mealdata.map((data)=><div key={data.idMeal} className="meatStyle" style={{textAlign:"center", display:"inline-block", margin:"20px", padding:"20px", marginLeft:"50px"}}>
        <img src={data.strMealThumb} style={{width:"200px", height:"200px", border:"5px solid blue" , borderRadius:"10px"}}></img>
        <h5>{data.strMeal}</h5>
        
      </div>)}
    
    </>
    
  );
}   
export default Meal;