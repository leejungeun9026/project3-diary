import React from 'react'
import { useParams } from 'react-router-dom';

function Diary() {
  const { id } = useParams();

  return (
    <div>
      {id}번 일기
    </div>
  )
}

export default Diary