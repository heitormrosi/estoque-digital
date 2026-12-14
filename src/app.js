import express from "express";
import { resolve } from "node:path"; 

import { 
    adicionarEstoque,
    pegarEstoque,
    excluirEstoque
} from "./db.js";

const app = express();

app.use(express.urlencoded({ extended: false }));

const PORT = process.env.PORT || 8080;

app.get("/", (req, res) => {
    res.sendFile(resolve(process.cwd(), "public", "index.html"));
});

app.post("/salvar", (req, res) => {
    adicionarEstoque(req.body.item, 1);

    res.redirect("/");
});

app.get("/recuperar", (req, res) => {
    res.json(pegarEstoque());
});

app.post("/excluir", (req, res) => {
    excluirEstoque(req.body.id);
    res.redirect("/");
});

function run() {
    app.listen(PORT, () => {
        console.log("> [SERVER] Ouvindo em http://localhost:" + PORT + "/");
    });
};

export default {
    run
};
