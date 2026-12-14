# Christmas-movie-API-final-project
# overview
# this overview project is a christmas movie API that has to with 3 routes which are the christmas movies, reviews, and user accounts. This is a databse where people could post their reviews for christmas movies. 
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

