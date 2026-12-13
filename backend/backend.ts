import express from 'express'
import cors from 'cors'
import session from 'express-session'
import { signupRouter } from './signup.backend'
import { loginRouter  } from './login.backend';
import { logoutRouter } from './logout.backend';
import fs from 'node:fs'
import http from 'node:http'
import https from 'node:https'

const key = fs.readFileSync("C:/xampp/apache/crt/localhost/server.key")
const cert = fs.readFileSync("C:/xampp/apache/crt/localhost/server.crt")

declare module 'express-session' {
  export interface SessionData {
    loggedin: boolean;
    username: string;
  }
}

const app = express();

app.use(express.json());
app.use(cors({
    origin: process.env.FRONTEND_ORIGIN ?? "https://localhost",
    credentials: true,
}));

app.use(
    session({
        name: "account",
        secret: 'XjFl@7-gB$ter(a1t;MDjGzNafZPxwn6',
        resave: false,
        saveUninitialized: true,
        cookie: {
            secure: false,
        }
    })
);


app.get('/', (req,res) => {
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
})

app.use("/signup", signupRouter);
app.use("/login", loginRouter);
app.use("/logout", logoutRouter);

https.createServer({
    key: key,
    cert: cert,
}, app).listen(3001, () => {
    console.log("HTTPS server running on port 3001")
})