# This is for simple repo for understanding monitoring (DevOps)

We have used package `prom-client` for monitoring how many requests hit our server written in express.

### To set up this
- Clone this repository
- use `npm install` to install packages (express and prom-client)
- `npm start` for starting the server
- Go to port 3000
- Go to `/metrics` to see the no. of req that are incoming to our server.


### This is the basic server code
```
import express from "express";
import client from "prom-client"

const app = express()

const counter = new client.Counter({
  name: "http_requests_total",
  help: "Total_HTTP Requests"
})

app.get('/', (req, res) => {
  counter.inc();
  res.send("Hello World")
})

app.get("/metrics", async(req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics())
})

app.listen(3000, ()=> {
  console.log("Your app is running on port 3000")
})
```

