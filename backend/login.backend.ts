import express from 'express'
import mysql from 'mysql'
import bcrypt from 'bcrypt'

var conn = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'wca'
});

type user = {
  id: number,
  username: string,
  password_hash: string,
}

type users = {
  [0]: user
}

conn.connect();

function getUsers(username: string) {
  return new Promise((resolve, reject) => {
    conn.query("SELECT * FROM `user` WHERE username = ?", [username]
        , (err, result) => {
              if(err) {
                return reject(err)
              }
              resolve(result)
          }
        
    )
  })
}

const loginRouter = express.Router();

loginRouter.get('/', (req, res) => {
    if(req.session.loggedin) {
        res.json({
            loggedin: req.session.loggedin,
            username: req.session.username
        })
    }else {
        req.session.loggedin = false
        req.session.username = ""
        res.json({error: "not loggedin"})
    }
  }
)

loginRouter.post('/', async (req,res) => {
  const {username, password} = req.body;

  const users = await getUsers(username) as users

  const name : string = users[0].username
  const password_hash : string = users[0].password_hash

  if(username === name) {
    bcrypt.compare(password, password_hash)

    .then((correct) => {
      if(correct) {

        req.session.loggedin = true
        req.session.username = username

      req.session.save((err) => {
        if (err) {
          res.status(500).json({ error: "Could not save session" });
          return;
        }
      
        res.json({ message: "You have logged in as " + req.session.username });
      });

      }else {
        res.json({error: "Incorrect username or password!"})
      }
    })
  }else {
    res.json({error: "Incorrect username or password!"})
  }

})

export {loginRouter}