const express = require('express');
var conexao = require('./conexaoBanco');
var bodyParser = require('body-parser');

const app = express();

//EJS
app.set('view engine', 'ejs')

// Middlewares
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true}));


// ======= ROTAS =======

// Home simples
app.get('/',(req, res) => {
    res.render('index', { titulo: 'Home' });
});

// Form para criar
app.get('/blog/criar', (req, res) => {
    res.render('criar', { titulo: 'Criar novo blog'});
});


// recebe o POST que vem do formulário
app.post('/blog/criar', function(req, res) {
    // var titulodoblog = req.body.titulodoblog;
    // var textocurtodoblog = req.body.textocurtodoblog;
    // var conteudoblog = req.body.conteudoblog;
    const {titulodoblog,textocurtodoblog,conteudodoblog }  = req.body;
    
    console.log('POST /blog/criar body =', req.body);
 

    var sql = "INSERT INTO novoblog(titulodoblog, textocurtodoblog, conteudodoblog) VALUES(?, ?, ?)";
    
    conexao.query(sql, [titulodoblog, textocurtodoblog, conteudodoblog], function(error, result){
    if(error) {
        console.error('Erro ao INSERT', error);
        return res;    
    }

    // SE sucesso: redireciona para listagem
    res.redirect('/novoBlog');   

});
});

// Listagem

app.get('/novoBlog', (req, res) => {
    const sql = 'SELECT * FROM novoBlog';
    conexao.query(sql, (error, rows) => {
        if(error) {
            console.error('Erro no SELECT', error);           
        }
        res.render('index', { titulo: 'Posts', novoBlog: rows});
    });
});

app.get('/sobre',(req, res) => {
    console.log('GET /sobre')
    res.render('sobre', { titulo: 'sobre'});
});

app.get("/sobrenos",(req, res) => {
    res.redirect('/sobre')
});

// 404 fim
app.use((req, res) => {
    res.status(404).render('404', {titulo: '404'});
});


app.listen(7000, () => console.log('Servidor: http://localhost:7000'));