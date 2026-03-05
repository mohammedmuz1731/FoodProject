import {useEffect,useState} from 'react';

function FetchDataAPI() {
    const [apiData,setApiData] = useState([]);
    useEffect(()=>{
        const fetchingNow = async()=>{
            const api = await fetch("https://jsonplaceholder.typicode.com/posts");
            const data = await api.json()
            setApiData(data);
            console.log(data);

        }
        fetchingNow();
    },[]);

   
  return (
    <div>
      
      <h2>{apiData.map((data)=><div key={data.id}>
        <h2>{data.id}</h2>
            <h3>{data.title}</h3>
            <h2>{data.body}</h2>
            
        </div>
         
      )}</h2>
    </div>
  );
}   
export default FetchDataAPI;