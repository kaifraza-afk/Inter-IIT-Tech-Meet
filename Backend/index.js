const express = require('express');
const path = require("path");
const app = express();
const fs=require('fs');
const { emitWarning } = require('process');
app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get('/', function(req, res) {
    fs.readdir('./files', function(error, files) {
        console.log(files);

        res.render('index', {files: files});
    });
});

app.get('/edit/:filename',function(req,res){
    res.render('edit',{filename: req.params.filename});
})
app.post('/create', function(req, res) {
    console.log("BODY:", req.body);

    if (!req.body.title) {
        return res.send("Title is missing");
    }

    fs.writeFile(
        `./files/${req.body.title.split(' ').join('')}.txt`,
        req.body.details,
        function(err) {
            if (err) return res.send(err.message);
            res.redirect("/");
        }
    );
});
app.get('/file/:filename', function(req, res) {
    fs.readFile(`./files/${req.params.filename}`,"utf-8",function(err,filedata){
        res.render('show',{filename:req.params.filename,filedata: filedata});
    })
});

app.post('/create', function(req, res) {
    fs.writeFile(`./files/${req.body.title.split(' ').join('')}.txt`,req.body.details,function(){
        res.redirect("/")
    });
});
app.listen(3000);
