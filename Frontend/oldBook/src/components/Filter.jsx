import React from 'react'
const Filter = (props) => {

  let filterData = props.filterData;


  return (
    <div className='w-11/12 flex flex-wrap max-w-max space-x-4 gap-y-4 mx-auto py-4 items-center gap-2 ' >
       {
        filterData.map(
        (data)=>{
          return(<button key={data.id} className='bg-gray-600 rounded-md p-2 text-white hover:bg-gray-500 border-2 transition-all duration-300 '  >{data.title}</button>)
        }
      )
       }
    </div>
  )
}

export default Filter