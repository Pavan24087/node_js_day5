const http = require('http')
const url = require("url")
http.createServer((req,res)=>{
    console.log("url:",req.url,"method:",req.method)

    const parsedUrl = url.parse(req.url,true);
    if(req.method === 'GET' && parsedUrl.pathname === "/products"){
        res.writeHead(200,{"content-type":"application/JSON"})
        res.write("product info")
        res.end()
    }
    else if(req.method === "POST" && parsedUrl.pathname === "/addProducts"){
     res.writeHead(201,{"content-type":"application/JSON"})
    res.write("products added")
    res.end()
    }
    else if(req.method === "PUT" && parsedUrl.pathname === "/updateProduct"){
    res.writeHead(201,{"content-type":"application/JSON"})
    res.write("product updated")
    res.end()
    }
    else if(req.method === "PATCH" && parsedUrl.pathname === "/updateCart"){
    res.writeHead(200,{"content-type":"application/JSON"})
    res.write("cart updated")
    res.end()
    }
    else if(req.method === "DELETE" && parsedUrl.pathname === "/removeCart"){
    res.writeHead(200,{"content-type":"application/JSON"})
    res.write("cart removed")
    res.end()
    }
    else if(req.method === "GET" && parsedUrl.pathname === "/api/allproducts"){
        const allproducts =
        [
  {
    "id": 1,
    "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
    "price": 109.95,
    "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
    "category": "men's clothing",
    "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
    "rating": {
      "rate": 3.9,
      "count": 120
    }
  },
  {
    "id": 2,
    "title": "Mens Casual Premium Slim Fit T-Shirts ",
    "price": 22.3,
    "description": "Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing. And Solid stitched shirts with round neck made for durability and a great fit for casual fashion wear and diehard baseball fans. The Henley style round neckline includes a three-button placket.",
    "category": "men's clothing",
    "image": "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png",
    "rating": {
      "rate": 4.1,
      "count": 259
    }
  }]
  res.writeHead(200,{"content-type":"application/JSON"})
  res.write(JSON.stringify(allproducts))
  res.end()
    }
    else{
    res.writeHead(404,{"content-type":"application/JSON"})
    res.write("Not Found")
    res.end()
    }
    
}).listen(3001,()=>{
    console.log("server running on port 3001")
})