const express = require("express");

const app = express();

const PORT = 80;

const supabase = require("./database");

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));

app.use(express.static(__dirname));

let usuarioSalvo = "";
let senhaSalva = "";


app.get("/", (req, res) => {

    res.sendFile(__dirname + "/projects.html");
});


app.get("/cadastra", (req, res) => {

    res.sendFile(__dirname + "/Cadastro.html");
});

app.get("/login", (req, res) => {

    res.sendFile(__dirname + "/Login.html");
});

app.post("/cadastrar", (req, res) => {

    usuarioSalvo = req.body.usuario;

    senhaSalva = req.body.senha;

    res.render("resposta", {

        mensagem:
        "Usuário cadastrado com sucesso!"
    });
});

app.post("/logar", (req, res) => {

    let usuario =
    req.body.usuario;

    let senha =
    req.body.senha;

    if (
        usuario === usuarioSalvo
        &&
        senha === senhaSalva
    ) {

        res.render("resposta", {

            mensagem:
            "Login realizado com sucesso! Mas...pra que você criou uma conta se não tem nada aqui??"
        });
    }

    else {

        res.render("resposta", {

            mensagem:
            "Usuário ou senha incorretos!"
        });
    }
});

app.listen(PORT, "0.0.0.0", () => {

    console.log(
        `Servidor rodando...`
    );
});

app.get("/blog", async (req, res) => {

    const { data, error } =
    await supabase
    .from("posts")
    .select("*");

    res.render("blog", {

        posts: data
    });
});



app.get("/cadastrar_post", (req, res) => {

    res.sendFile(
        __dirname +
        "/cadastrar_post.html"
    );
});



app.post("/novo_post", async (req, res) => {

    const titulo =
    req.body.titulo;

    const resumo =
    req.body.resumo;

    const conteudo =
    req.body.conteudo;

    await supabase
    .from("posts")
    .insert([
        {
            titulo,
            resumo,
            conteudo
        }
    ]);

    res.redirect("/blog");
});