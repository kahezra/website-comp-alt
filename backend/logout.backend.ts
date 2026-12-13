import express from 'express'

const logoutRouter = express.Router();

logoutRouter.post('/', (req,res) => {
    req.session.destroy(() => {
        res.clearCookie('account'); 
        res.json({ message: 'Successfully logged out' });
    });
});

export {logoutRouter};