import express from 'express'

const app = express();

app.get('/api/health',(req,res)=>{
    return res.json({status:"ok"})
})

app.listen(3001,()=>{
    console.log('server running on http://localhost:3001')
})