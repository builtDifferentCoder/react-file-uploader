concurrently->to run frontend and backend at the same time
express-fileupload->to upload files
script->"dev":"concurrently \"npm run server\" \"npm run client\""
use fileupload
create an upload endpoint
if no file return no file
else use file.mv(path where you want to store,err callback)
return res.json(fileName,filePath)

fa-react->icon
components->
    fileUpload->state(file,fileName,uploaded-file,message,upload-percentage),functions(onChange,onSubmit(append the file using form data obj)),in headers->content-type is multitype/form-data
    onUploadProgress->progressEvent=>{}