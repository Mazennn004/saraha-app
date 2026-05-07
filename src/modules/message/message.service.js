
import messageRepositery from '../../DB/repository/message.repositery.js';
import userRepository from '../../DB/repository/user.repository.js';

import { BadRequestException, NotFoundException } from './../../common/Error/error-exceptions.js';

export const sendAnonymousMessage=async(body)=>{
    if(!body) throw new BadRequestException("provide a body");
    const {content,recieverId}=body;
    const reciever=await userRepository.findDocumentById(recieverId)
    if(!reciever) throw new NotFoundException("user not found");
    const newMessage=await messageRepositery.createDocument(body);
    if(!newMessage) throw new BadRequestException("could not send message")
    return "successfully sent message"
}
export const getLoggedInUserMessages=async(user,query)=>{
    const {limit,page}=query;
    let skip=(page-1)*limit;
    const {_id}=user;

    const messages=await messageRepositery.findAllDocuments({recieverId:_id},{__v:0,recieverId:0},limit,skip);
    
    return {count:messages.length,messages}
}