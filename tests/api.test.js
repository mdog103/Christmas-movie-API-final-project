const request = require("supertest")
const app = require("../server.js")
const {sequelize} = require("../database/models/index.js")
 beforeEach(async()=> { expect(sequelize.options.storage).toBe(":memory:") 
    await sequelize.sync({force:true})})
    afterAll(async()=>{await sequelize.close()})
        
      
    test("get christmas movies correctly should return 200", async()=>{  const response = await request(app).get("/api/christmasmovies")
    expect(response.status).toBe(200)})

     test("get christmas movies incorrectly should return 404", async()=>{  const response = await request(app).get("/api/christmasmovies/999")
    expect(response.status).toBe(404)})
      test("get users correctly should return 200", async()=>{  const response = await request(app).get("/api/users")
    expect(response.status).toBe(200)})
      test("get users incorrectly should return 404", async()=>{  const response = await request(app).get("/api/users/999")
    expect(response.status).toBe(404)})

     test("get reviews correctly should return 200", async()=>{  const response = await request(app).get("/api/reviews")
    expect(response.status).toBe(200)})
    test("get reviews incorrectly should return 404", async()=>{  const response = await request(app).get("/api/reviews/999")
    expect(response.status).toBe(404)})




    
