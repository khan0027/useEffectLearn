import './App.css'
import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Filter from './components/Filter'
import Cards from './components/Cards'
import { filterData,apiUrl } from './data'
import Spinner from './components/Spinner'
import { toast } from 'react-toastify'


function App() {

  const [courses,setCourses] = useState(null);
  const [loading,setLoading] = useState(true);

  async function fetchData (){
    setLoading(true);
    try {
      const response  = await fetch(apiUrl);
      const output = await response.json();

      setCourses(output.data);
    } catch (error) {
      toast.error("Problem in network")
    }
    setLoading(false);
  }

  useEffect(()=>{
    fetchData();
  },[]);

  return (
    <div className='min-h-screen flex flex-col bg-gray-800 ' >

      <div>

      <Navbar />
      </div>
      <div>
      <Filter 
      filterData = {filterData}
      />

      </div>
      <div className='w-11/12 max-w-[1200px] mx-auto flex justify-center items-center min-h-[50vh]' >
        {
          loading ? (<Spinner />) : (<Cards courses={courses} />)
        }
      </div>
    </div>
  )
}

export default App
