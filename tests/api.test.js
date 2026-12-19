const request = require("supertest")
const app = require("../server.js")
const {sequelize} = require("../database/models/index.js")
const jwt = require('jsonwebtoken')
const admintoken = jwt.sign({id:4,username:"token457",email:"token457@example.com",role:"admin"}, process.env.JWT_SECRET)
const usertoken = jwt.sign({id:4,username:"token457",email:"token457@example.com",role:"user"}, process.env.JWT_SECRET)
 beforeEach(async()=> { expect(sequelize.options.storage).toBe(":memory:") 
    await sequelize.sync({force:true})})
    afterAll(async()=>{await sequelize.close()})
        
      
    test("get christmas movies correctly should return 200", async()=>{  const response = await request(app).get("/api/christmasmovies")
    expect(response.status).toBe(200)})

     test("get christmas movies incorrectly should return 404", async()=>{  const response = await request(app).get("/api/christmasmovies/999")
    expect(response.status).toBe(404)})
      test("get users correctly should return 200", async()=>{  const response = await request(app).get("/api/users").set("authorization",`Bearer ${admintoken} `)
    expect(response.status).toBe(200)})
      test("get users incorrectly should return 404", async()=>{  const response = await request(app).get("/api/users/999").set("authorization",`Bearer ${admintoken} `)
    expect(response.status).toBe(404)})

     test("get reviews correctly should return 200", async()=>{  const response = await request(app).get("/api/reviews")
    expect(response.status).toBe(200)})
    test("get reviews incorrectly should return 404", async()=>{  const response = await request(app).get("/api/reviews/999")
    expect(response.status).toBe(404)})


test(" successfull registration should return 201", async()=>{  const response = await request(app).post("/api/users")
   
 .send({"username":"mondo469","email":"mondo469@example.com","password":"mon123"})
expect(response.status).toBe(201)})

test(" missing registration should return 400", async()=>{  const response = await request(app).post("/api/users")
   
 .send({"username":"mondo469","email":"mondo469@example.com"})
expect(response.status).toBe(400)})

test(" duplicate registration should return 409", async()=>{ await request(app).post("/api/users")
   
 .send({"username":"mondo469","email":"mondo469@example.com","password":"mon123"})
  const response = await request(app).post("/api/users")
   .send({"username":"mondo469","email":"mondo469@example.com","password":"mon123"})

   
 
expect(response.status).toBe(409)})

test(" successfull login should return 200", async()=>{ await request(app).post("/api/users")
   
 .send({"username":"mondo469","email":"mondo469@example.com","password":"mon123"})
  const response = await request(app).post("/api/users/login")
   .send({"email":"mondo469@example.com","password":"mon123"})

   
 
expect(response.status).toBe(200)})


test(" unsuccessfull login should return 401", async()=>{ await request(app).post("/api/users")
   
 .send({"username":"mondo469","email":"mondo469@example.com","password":"mon456"})
  const response = await request(app).post("/api/users/login")
   .send({"email":"mondo469@example.com","password":"mon123"})

   
 
expect(response.status).toBe(401)})


test("get users should log out successfully and return 200", async()=>{  const response = await request(app).post("/api/users/logout").set("authorization",`Bearer ${admintoken}`)
    expect(response.status).toBe(200)})


    test("missing token should return 401", async()=>{  const response = await request(app).post("/api/users/logout")
    expect(response.status).toBe(401)})


    test("invalid token should return 401", async()=>{  const response = await request(app).get("/api/users").set("authorization",`Bearer badmintoken `)
    expect(response.status).toBe(401)})



     test("nonadmin access should return 403", async()=>{  const response = await request(app).get("/api/users").set("authorization",`Bearer ${usertoken} `)
    expect(response.status).toBe(403)})



      test("nonadmin access not toward another profile should return 403", async()=>{  const response = await request(app).get("/api/users/999").set("authorization",`Bearer ${usertoken}`)
    expect(response.status).toBe(403)})


      test("get christmas movies correctly by filteryear should return 200", async()=>{ const createdmovie = await request(app).post("/api/christmasmovies").set("authorization",`Bearer ${admintoken}`)
    .send({"title":"the polar express","releaseYear":2004,"genre":"animation"}) 
    const response = await request(app).get("/api/christmasmovies/?releaseYear=2004")
    
    

   expect(response.status).toBe(200)
    expect (response.body[0].releaseYear).toBe(2004)})

      test("get christmas movies incorrectly by filteryear should return 400", async()=>{  const response = await request(app).get("/api/christmasmovies/?releaseYear=abc")
    expect(response.status).toBe(400)})


    test("get christmas movies incorrectly by invalid update should return 400", async()=>{  const response = await request(app).put("/api/christmasmovies/1").set("authorization",`Bearer ${admintoken}`)
    .send({"title":"home alone","releaseYear":"abc","genre":"comedy"})
   
    expect(response.status).toBe(400)})


     test("delete christmas movies correctly should return 200", async()=>{  const createdmovie = await request(app).post("/api/christmasmovies").set("authorization",`Bearer ${admintoken}`)
    .send({"title":"home alone","releaseYear":1990,"genre":"comedy"})
      const response =  await request(app).delete(`/api/christmasmovies/${createdmovie.body.id}`).set("authorization",`Bearer ${admintoken}`)

   expect(response.status).toBe(200)})
    


    
test(" submitting a nonexistent movie should return 400", async()=>{ await request(app).post("/api/users")
   
 .send({"username":"mondo469","email":"mondo469@example.com","password":"mon456"})
  const loginResponse = await request(app).post("/api/users/login")
   .send({"email":"mondo469@example.com","password":"mon456"})

   
 const response = await request(app).post("/api/reviews").set("authorization",`Bearer ${loginResponse.body.token}`)
   
   .send({"movieID":999,"rating":8,"reviewText":"Great Movie"})
expect(response.body.error).toBe("invalid movie or user id")
expect(response.status).toBe(400)})

 test("updated christmas movies correctly should return 200", async()=>{  const createdmovie = await request(app).post("/api/christmasmovies").set("authorization",`Bearer ${admintoken}`)
    .send({"title":"home alone","releaseYear":1990,"genre":"comedy"})
      const response = await request(app).put(`/api/christmasmovies/${createdmovie.body.id}`).set("authorization",`Bearer ${admintoken}`)
      .send({"title":"home alone 2","releaseYear":1992,"genre":"comedy"})
   expect(response.status).toBe(200)})