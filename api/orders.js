// Share exactly the same validation and email flow with the local server.
const {createServer}=require('../server.cjs');
const handler=createServer().listeners('request')[0];
module.exports=(req,res)=>{req.url='/api/orders';return handler(req,res);};
