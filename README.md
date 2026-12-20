# Christmas-movie-API-final-project
# overview
 this overview project is a christmas movie API that has to with 3 routes which are the christmas movies, reviews, and user accounts. This is a database where people could post their reviews for christmas movies.
 there is also a authentication and authorization along with it as each user uses the database they can give out their review and rating while their reviews are protected. users can discover movies by using a search by release year genre, and title, and reviewing movies can be used for reviewtext. Movies can be filtered by title,genre, and release year by using a filter search function. 

# feature list
movie CRUD operations: GET,POST,PUT,DELETE
movie searching and filtering: by genre,releaseYear, and title
user registration,login, and logout: used by authentication and authorization
JWT authentication: has imports and is for email,username and password
Role based Authorization: used specifically for admin
movie ratings and reviews: ratings as an integar and reviews as a string
input validation and error handling: for invalid username,email,password and token etc
automated testing: for movies, users, and reviews in total 22 tests. 
# installation and setup instructions
1. install node.js and npm after cloning into vs code and navigating into project folder
2. install dependencies
3. create a .env file that includes JWT_SECRET (keep it secret) and JWT_EXPIRES_IN
4. npm run setup on the terminal
5. npm run seed(keep in mind this erases existing data)
6. start the server with npm start
7. run automated tests using npm test 
http://localhost:3000
https://christmas-movie-api-final-project-1.onrender.com


# the instructions are 
1. clone repository with the git clone using git bash
2. install dependencies on the terminal with vs code
3. initialize database with imports
4. make a seed script for database and run seed in terminal
5. this will start the server
6. run automated test with npm.cmd test 
# Api crud points 

1. get all christmas movies, get endpoint, get 200 ok request url:http://localhost:3000/api/christmasmovies
2. create christmas movies, post endpoint, paremeters:title,releaseYear,genre, get 201 created, http://localhost:3000/api/christmasmovies 
3. Get christmas movies by Id, get endpoint, get 200 ok, http://localhost:3000/api/christmasmovies/10, parameters: title, releaseYear, genre
4. update christmas movie, put endpoint, parameters:title,releaseYear,genre, get 200 ok, url:http://localhost:3000/api/christmasmovies/10
5. delete christmas movie, delete endpoint, get 200 ok, http://localhost:3000/api/christmasmovies/10
6. get all users, get endpoint, get 200 ok request, url:http://localhost:3000/api/users
7. create new users, post endpoint, get 201 created, parameters: username and email, http://localhost:3000/api/users
8. get user by ID, get endpoint, get 200 ok, http://localhost:3000/api/users/7, parameters:username and email
9. upate user, put endpoint, get 200 ok, http://localhost:3000/api/users/7, parameters username and email
10. delete user, delete endpoint, get 200 ok, http://localhost:3000/api/users/7
11. get all reviews, get endpoint, get 200 ok request,url:http://localhost:3000/api/reviews
12. create new reviews, post endpoint, get 201 created, parameters: movieID,userID, rating, reviewText, http://localhost:3000/api/reviews
13. get review by ID, get endpoint get 200 ok, parameters:movieID,userID,rating,reviewText,
http://localhost:3000/api/reviews/5
14. update review, put endpoint,get 200 ok, http://localhost:3000/api/reviews/5, parameters:movieID,userID,rating,reviewText
15. delete review, delete endpoint, get 200 ok, http://localhost:3000/api/reviews/5
16. GET all movies, public authentication, parameters are optional title, release year and genre, 200 ok
17. POST movie, no authentication(admin only), parameters are title releaseYear, and genre, 200 ok
18. GET movie by ID, public authentication, ID in url, 200 ok
19. PUt movie, admin only, parameters are ID,title,releaseYear,genre
20. DELETE movie, admin only, ID in url,200 ok ( admin endpoints require a bearer token) 
21. GET all users, admin only, parameters none 200 ok
22. POST user register, Public, username, email, and password 201 created
23. GET user by ID, accounter owner or administration, ID in url 200 ok
24. PUT user, account owner or administration, ID, username, and email,
25. DELETE user, verify against delete route, ID in url(POST /api/users/login and) email and password, jwt token and 200 ok
POST(/api/users/logout) requires bearer token and 200 ok 
26. GET all reviews, public authentication, no parameters, 200 ok
27. POST review, Authenticated user, Parameters: reviewText,movieID,rating 201 created
28. GET review by ID, verify route, ID and review fields easy to change, 200 ok
29. PUT review, verify route, ID and changable review field
30. DELETE review, verify route, ID in url
ratings must be integers between 1-10
Creating review:JWT token after userID,( have to remove userID from POST body parameters)
# authentication guide
1. Register: a account is created using username email and password
2. login: email and password must be submitted to recieve JWT token
3. Access protected endpoints: Include JWT and Bearer token in authrization header
4. logout: Send an authenticated logout request and discard token from client

# user roles and permissions
1. Public: browse movies and reviews and register login
2. User: profile and reate reviews are accessed and updated
3. Admin: Manage movies, view all users, and have access to other users. 
# response formats and error codes
1. 200 successfull rquest
2. 201 resource created
3. 400 missing or invalid input
4. 401 missing or invalid authentication
5. 403 insufficient permmisions
6. 404 resource not found
7. 409 duplicate registration
8. 500 internal server error



