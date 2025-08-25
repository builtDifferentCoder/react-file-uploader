

import { FaReact } from "react-icons/fa";
import FileUpload from './components/fileupload';

const App = () => {
  return (
    <div className='min-h-screen mx-auto flex items-center justify-center bg-gradient-to-br from-blue-500 via-yellow-500 to-pink-100 shadow-lg p-10'>
      <div className='w-full max-w-md  rounded-lg h-[30rem] p-10 shadow-md bg-gray-300 mt-[4rem]'>
         <div className='flex items-center justify-center w-full m-2 p-2'>
           <FaReact className='size-12 mr-3'/>
          <h1 className='text-2xl text-center font-extrabold'>React File Upload</h1>
         </div>
         <FileUpload/>
      </div>
    </div>
  )
}

export default App
