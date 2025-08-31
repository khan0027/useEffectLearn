import React, { useState } from 'react'
import {FcLike} from 'react-icons/fc'
import { FcLikePlaceholder } from "react-icons/fc";
import { toast } from 'react-toastify';

const Card = (props) => {
  
  const course = props.course;

  const [liked,handleLiked] = useState(false);
  function likeHandler(){

    return handleLiked(liked => !liked);
  }

  return (
    <div className='w-[300px] bg-gray-600 rounded-md overflow-hidden relative ' >
      <div className='' ><img src={course.image.url} /></div>
      <div className='absolute top-36 left-62 '  >
        <button onClick={()=>{likeHandler()}} className=' rounded-full bg-white p-2 ' >
          {
            liked ? <FcLike size={24} /> : <FcLikePlaceholder size={24}  />
          }
        </button>
      </div>
      <div className='ml-4 mr-2 mt-2' >
        <h2 className='text-xl font-semibold text-white' >{course.title}</h2>
      </div>
      <div className='ml-4 mr-2 text-white text-sm mt-3 mb-3' >
        <p>{course.description}</p>
      </div>
    </div>
  )
}

export default Card