import axios from "axios";
import { useEffect, useState } from "react";

const useAppData = () => {
  const [appData, setAppData] = useState([]);
  const [loader, setLoader] = useState(true);

  const [error, setError] = useState(null);
  useEffect(()=>{
    setLoader(true)
    axios('/AppsData.json')
    .then(data=>setAppData(data.data))
    .catch(err=>setError(err))
    .finally(()=>setLoader(false))
  },[])
  return{appData,loader,error}

  
};
export default useAppData;
