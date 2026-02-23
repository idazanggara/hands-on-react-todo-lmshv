import React from 'react'

const Loading = () => {
  return (
    <>
      <div className='text-center py-5'>
        <div className="spinner-border text-primary" role="status" />
        <p className='mt-2'>Loading...</p>
      </div>
      <p aria-hidden="true">
        <span class="placeholder col-6"></span>
      </p>

      <a class="btn btn-primary disabled placeholder col-4" aria-disabled="true"></a>
    </>

  )
}

export default Loading
