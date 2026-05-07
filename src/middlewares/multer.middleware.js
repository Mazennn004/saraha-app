import multer from "multer";
import fs from "node:fs";
import { AllowedFileTypes } from "../common/constants.js";
import { BadRequestException } from "../common/Error/error-exceptions.js";

const multerrLocal = () => {
  const storage = multer.diskStorage({
    destination:(req,file,cb)=>{
      const path=`uploads/${file.fieldname}s/${req.user._id}`
      fs.mkdirSync(path,{recursive:true})
       cb(null,path)
    },
    filename: (req, file, cb) => {
      cb(null, `${Date.now()}-${file.originalname}`);
    },
  });
  const fileFilter = (req, file, cb) => {
    const [fileType, extention] = file.mimetype.split("/");
    const allowedExtentions = AllowedFileTypes[fileType];
    if(!allowedExtentions){return cb(new BadRequestException("File type not supported"),false)}
    if (allowedExtentions.includes(extention)) {
      return cb(null, true);
    } else {
      return cb(
        new BadRequestException(
          `File Type ${fileType}/${extention} is not allowed`,
        ),
        false,
      );
    }
  };

  
  return multer({ fileFilter, storage, limits:{fields:1,fileSize:6000000} });
};

export default multerrLocal;
