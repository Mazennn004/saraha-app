
import { User } from './../models/user.model.js';
 export class BaseRepository {

    constructor(model){
       this.model=model
    }
     createDocument(data){
        return this.model.create(data); 
    }

    findDocumentById(id,select={}){
        return this.model.findById(id).select(select)
    }
    findAllDocuments(filters,select={},limit=10,skip=0,sort="desc"){
        return this.model.find(filters).select(select).sort(sort).limit(limit).skip(skip)
    }
    findOneDocument(filters,select={}){
        return this.model.findOne(filters).select(select)
    }
 
    findByIdAndUpdateDocument(id,data,options={}){
        return this.model.findByIdAndUpdate(id,data,options);
    }
    findByIdAndDeleteDocument(id,options={}){
        return this.model.findByIdAndDelete(id,options)
    }
    deleteAllDocuments(filters,options){
        return this.model.deleteMany(filters,options)
    }
}
export default new BaseRepository()