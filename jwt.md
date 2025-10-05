It is a token used which act as a response. if the user is not logged in , token is send from server ot the client, 
xxx.yyyy.zzzz there are 3 dots
the tokens are encoded and encryoted
It is basically a string
2 types : with data and without data 
without data : ewbhfvewvfewhj (length dependent on me)
2 copies of token are made one in the db and another is send to the user/client
client sends to the server the token and checks the token and gets verified using the db
access token : short lived toke ; one day ; 
refresh token: 10 days ; 
both of them are with data

sometimes access token is expired and user gets logged out
401 is send from client to server and new token is being made