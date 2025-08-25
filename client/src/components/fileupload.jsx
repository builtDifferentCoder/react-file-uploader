import { useState } from "react"
import axios from "axios"
import Progress from "./progress"

const FileUpload = () => {
    const[file,setFile]=useState("")
    const[fileName,setFileName]=useState("")
    const[uploadedFile,setUploadedFile]=useState({})
    const[uploadPercentage,setUploadPercentage]=useState(0)
    const onSubmit=async(e)=>{
        e.preventDefault()
        const formData=new FormData()
        formData.append("file",file)
        console.log("clicked")
        try{
            const res=await axios.post("http://localhost:2000/upload",formData,{
                headers:{
                    "content-type":"multipart/form-data"
                },
                onUploadProgress:ProgressEvent=>{
                    setUploadPercentage(parseInt(Math.round((ProgressEvent.loaded*100)/ProgressEvent.total)))
                }
            })
            setTimeout(()=>setUploadPercentage(0),10000)
            const {fileName,filePath}=res.data
            setUploadedFile({fileName,filePath})
            console.log(uploadedFile)
           window.alert("File Uploaded")
        }catch(e){
            window.alert("File Upload failed",e)
            setUploadPercentage(0)
        }
    }
    const onChange=(e)=>{
        setFile(e.target.files[0])
        setFileName(e.target.files[0].name)
    }
  return (
    <form onSubmit={onSubmit}>
      <div className="my-4">
        <input type="file" className="w-full border border-gray-300 rounded-lg shadow-md px-3 py-2 m-2" onChange={onChange}  />
        <Progress percentage={uploadPercentage}/>
        <label className="block text-center text-gray-700">{fileName}</label>
        <button className="w-full text-white bg-purple-600 font-bold px-3 py-2 rounded-lg shadow-md m-2 transition transform hover:scale-105" type="submit">Upload</button>
      </div>
      {uploadedFile.fileName&&<div className="my-2 flex items-center justify-center flex-col">
            <h2 className="text-xl font-bold text-gray-700 m-1">{uploadedFile.fileName}</h2>
            <div className="rounded-lg shadow-md my-2">
                <img src={uploadedFile.filePath} alt="uploaded-file" className="w-full h-[8rem]
                object-cover" />
            </div>
        </div>}
    </form>
  )
}

export default FileUpload
