// port config
const port = 3001;

// express config
const exp = require('express');

// create server
const app = exp();

// middleware
app.use(exp.urlencoded({ extended: true }));
app.use(exp.json());
app.use(exp.static('public'));

let name = "";

//GET
app.get('/',(req,res)=>{
     res.sendFile(__dirname + '/public/login.html');
});

// test API
app.get('/api', (req, res) => {
    res.json({ message: "HELLO" });
});

// POST request to receive name
app.post('/submit', (req, res) => {

    name = req.body.username;   // store name in variable

    // redirect using GET with query parameter
    res.redirect(`/?username=${name}`);
});

// start server
app.listen(port, () => {
    console.log(`Server started at port: ${port}`);
});