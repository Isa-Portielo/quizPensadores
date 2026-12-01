import * as SQLite from 'expo-sqlite';

const DB_NAME = 'nossoBanco.db';

export interface Usuario {
    id: number;
    nome: string;
    imagem: string | null;
    email: string;
    senha: string;
}

export interface Comentario {
    id: number;
    imagem: string | null;
    nota: number;
    descricao: string;
    usuario_id: number;
}

export async function setupDatabase(): Promise<SQLite.SQLiteDatabase>{

    const db = await SQLite.openDatabaseAsync(DB_NAME);

    await db.execAsync(`
            CREATE TABLE IF NOT EXISTS usuarios (
             id INTEGER PRIMARY KEY AUTOINCREMENT,
             nome TEXT NOT NULL,
             imagem TEXT,
             email TEXT NOT NULL,
             senha TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS comentarios (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            imagem TEXT,
            nota INTEGER NOT NULL,
            descricao TEXT NOT NULL,
            usuario_id INTEGER NOT NULL
            REFERENCES usuarios(id)
            );
        `);
        
        const colunasUsuarios = await db.getAllAsync<{ name: string}>(
            'PRAGMA table_info(usuarios)'
        );
        if(!colunasUsuarios.some((coluna)=> coluna.name === 'imagem')){
            await db.execAsync('ALTER TABLE usuarios ADD COLUMN imagem TEXT');
        }

        const colunasComentarios = await db.getAllAsync<{name:string}>(
            'PRAGMA table_info(comentarios)'
        )
        if(!colunasComentarios.some((coluna)=> coluna.name === 'usuario_id')){
            await db.execAsync('ALTER TABLE comentarios ADD COLUMN usuario_id INTEGER NOT NULL REFERENCES usuarios(id)');
        }
         if(!colunasComentarios.some((coluna)=> coluna.name === 'imagem')){
            await db.execAsync('ALTER TABLE comentarios ADD COLUMN imagem TEXT');
        }

        return db;

    }

    export const usuarioService = { 
        async create(db: SQLite.SQLiteDatabase, nome: string, email: string, senha: string){
            return db.runAsync(
                'INSERT INTO usuarios (nome, imagem, email, senha) VALUES(?,?,?,?)',
                [nome, null, email, senha]
            );
        },

        async getAll (db:SQLite.SQLiteDatabase): Promise<Usuario[]>{
            return db.getAllAsync <Usuario>(
                'SELECT * FROM usuarios ORDER BY'
            )
        },

      /*  async update(
            db: SQLite.SQLiteDatabase,
            id: number,
            nome: string,
            imagem: string | null,
            email: string,
            senha: string) {
                return db.runAsync(
                    'UPDATE usuario SET nome = ?, imagem = ?, email = ?, senha = ?, WHERE id = ?',
                    [nome, imagem, email, senha, id]
                );
            }, */
        
        async contComentarios(db: SQLite.SQLiteDatabase, usuarioId: number): Promise<number>{
            const resultado = await db.getFirstAsync<{total: number}> (
                'SELECT COUNT(*) AS total FROM comentarios WHERE usuario_id = ?',
                [usuarioId]
            );
            return resultado?.total ?? 0;
        },
        
        async delete(db: SQLite.SQLiteDatabase, id: number){
            return db.runAsync('DELETE FROM projetos WHERE id = ?', [id]);
        },
        
        };

    export const dbService ={
        async create(
            db: SQLite.SQLiteDatabase,
            id: number,
            imagem: string | null,
            nota: string,
            descricao: string,
            usuarioId: number
        ) {
            return db.runAsync(
                'INSERT INTO comentarios (imagem, nota, descricao, usuario_id) VALUES (?, ?, ?, ?)',
                [imagem, nota, descricao, usuarioId]
            );
        },

        async getALL(db:SQLite.SQLiteDatabase): Promise<Comentario[]>{
            return db.getAllAsync<Comentario>(
                'SELECT * FROM comentarios ORDER BY id DESC'
            );
        },

        async update(
            db: SQLite.SQLiteDatabase,
            id: number,
            novaNota: string,
            novaDescricao: string,
            novaImagem: string | null,
        ){
            return db.runAsync(
                'UPDATE comentarios SET nota = ?, descricao = ?, imagem = ? WHERE id = ?',
                [novaNota, novaDescricao, novaImagem, id]
            );
        },

       async delete(db: SQLite.SQLiteDatabase, id: number){
            return db.runAsync('DELETE FROM comentarios WHERE id = ?', [id]);
        },
    }
