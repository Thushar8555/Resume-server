// json server
const jsonserver = require('json-server')

// create resume server
const rbserver = jsonserver.create()

// router
const router = jsonserver.router('db.json')

// middleware
const middleware = jsonserver.defaults()

// port
const port = 4000

// create a middleware for rb-server
rbserver.use(middleware)

// router for rb-server
rbserver.use(router)

rbserver.listen(port,()=>{
    console.log(`RB- server started running at port:${port}....waiting for clint request.. `);
    
})

