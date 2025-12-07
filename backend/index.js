const express = require('express')
const cors=require('cors')
const { generateToken } = require('./auth')
const { verify } = require('jsonwebtoken')
const app=express()
app.use(cors())

const students=[
    {
        'rollno':1,
        'name':'sita',
        'std':1,
        'sec':'A'
    },
    {
        'rollno':2,
        'name':'rishan',
        'std':1,
        'sec':'B'

    }
]
app.get('/students/list',(request,response)=>{
    response.json(students)
})





app.post('/students/add',(request,response)=>{
const{authorization}=request.headers;
if(!authorization)
    {
        return response.json({
            message:"token has to be passed"
        });
    }

    const user=verifyToken(authorization);
    console.log(JSON.stringify(user))
    if(user.role=="agent"){
        const {id,name,std,sec}=request.body;
    students.push({
        id:id,
        name:name,
        std:std,
        sec:sec

    })
   
    return response.json({
        'message':'sucessful'
    });
}else{
    return response.json({
        message:"not allowed",
    })
}

})
app.listen(3001,()=>console.log('server started'))




