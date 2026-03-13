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