const express = require('express');
const app = express();
const port = 8000;
const connectDB = require('./db/dbConnection');
const User = require('./db/user');
const cors = require('cors');

//Middleware for  passing JSON
app.use(express.json());

app.use(cors())

app.post('/register', async(req, res) => {
    try {
          const { username, password  } =  req.body;
          console.log("username", username, password)
          const user = new User({ username: username, password: password})
          console.log("user", user)
          await user.save();
          res.status(201).json({message: 'Registration Successful'});
    } catch (error) {
        console.error("Registration error:", error);
          res.status(500).json({error: 'Registration failed'})
    }
})

app.post('/login', async(req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username: username });
        if(!user) {
            return res.status(401).json({error: 'Invalid username or password'})
        }
        if(user.password !== password) {
          return res.status(401).json({error: 'Invalid username or password'})
        }
        res.status(200).json({message: 'Login successfully'});

    } catch (error) {
        res.status(500).json({error: 'Login failed'})
    }

})




connectDB()

app.listen(port, () => {
    console.log(`server is listening prot ${port}`)
})