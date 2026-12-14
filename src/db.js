import {
    DatabaseSync
} from "node:sqlite";

function criarDB() {
    try {
        const db = new DatabaseSync("database.sqlite");

        if(!db.close) throw new Error("Não há db.close()");


        db.exec(`
            CREATE TABLE IF NOT EXISTS estoque (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                produto TEXT NOT NULL,
                quantidade INTEGER NOT NULL
            );
        `);

        return db;
    } catch(e) {
        console.error(e);
    }
}

const db = criarDB();

function adicionarEstoque(produto, quantidade) {
    try {
        const stmt = db.prepare(`
            INSERT INTO estoque(produto, quantidade)
                VALUES (?, ?);
        `);

        stmt.run(produto, quantidade);
    } catch(e) {
        console.error(e);
    }
}

function pegarEstoque() {
    try {
        const stmt = db.prepare(`
            SELECT * FROM estoque;
        `);

        return stmt.all();
    } catch(e) {
        console.error(e);
    }
}

function excluirEstoque(id) {
    try {
        const stmt = db.prepare(`
            DELETE FROM estoque
                WHERE id = ?;
        `);

        stmt.run(id);
    } catch(e) {
        console.error(e);
    }
}

function alterarQuantidade(id, quantidade) {
    try {
        const stmt = db.prepare(`
            UPDATE estoque SET quantidade = ? 
                WHERE id = ?;
        `);

        stmt.run(quantidade, id);
    } catch(e) {
        console.error(e);
    }
}

export {
    adicionarEstoque,
    pegarEstoque,
    excluirEstoque,
    alterarQuantidade
};
