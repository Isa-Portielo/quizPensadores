import * as SQLite from 'expo-sqlite';

const DB_NAME = 'nossoBanco.db';

export interface Usuario {
    id: number;
    nome: string;
    email: string;
    senha: string;
}

export interface Comentario {
    id: number;
    nota: number;
    descricao: string;
    usuario_id: number;
    usuario_nome: string;
}

export async function setupDatabase(): Promise<SQLite.SQLiteDatabase>{

    const db = await SQLite.openDatabaseAsync(DB_NAME);

    await db.execAsync(`
            CREATE TABLE IF NOT EXISTS usuarios (
             id INTEGER PRIMARY KEY AUTOINCREMENT,
             nome TEXT NOT NULL,
             email TEXT NOT NULL,
             senha TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS comentarios (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nota INTEGER NOT NULL,
            descricao TEXT NOT NULL,
            usuario_id INTEGER NOT NULL
            REFERENCES usuarios(id)
            );
        `);
        
        const colunasUsuarios = await db.getAllAsync<{ name: string}>(
            'PRAGMA table_info(usuarios)'
        );
        if(!colunasUsuarios.some((coluna)=> coluna.name === 'nome')){
            await db.execAsync('ALTER TABLE usuarios ADD COLUMN nome TEXT');
        }

        const colunasComentarios = await db.getAllAsync<{name:string}>(
            'PRAGMA table_info(comentarios)'
        )
        if(!colunasComentarios.some((coluna)=> coluna.name === 'usuario_id')){
            await db.execAsync('ALTER TABLE comentarios ADD COLUMN usuario_id INTEGER NOT NULL REFERENCES usuarios(id)');
        }
        return db;
    }

    export const usuarioService = { 
        async create(db: SQLite.SQLiteDatabase, nome: string, email: string, senha: string){
            return db.runAsync(
                'INSERT INTO usuarios (nome, email, senha) VALUES(?,?,?)',
                [nome, email, senha]
            );
        },

        async getAll (db:SQLite.SQLiteDatabase): Promise<Usuario[]>{
            return db.getAllAsync <Usuario>(
                'SELECT * FROM usuarios ORDER BY id'
            )
        },
        async getByEmail(db: SQLite.SQLiteDatabase, email: string): Promise<Usuario | null> {
                return db.getFirstAsync<Usuario>(
                    'SELECT * FROM usuarios WHERE email = ?',
                    [email]
                );
            },
            async login(db: SQLite.SQLiteDatabase, email: string, senha: string): Promise<Usuario | null> {
                return db.getFirstAsync<Usuario>(
                    'SELECT * FROM usuarios WHERE email = ? AND senha = ?',
                    [email, senha]
                );
            },
        async contComentarios(db: SQLite.SQLiteDatabase, usuarioId: number): Promise<number>{
            const resultado = await db.getFirstAsync<{total: number}> (
                'SELECT COUNT(*) AS total FROM comentarios WHERE usuario_id = ?',
                [usuarioId]
            );
            return resultado?.total ?? 0;
        },
        
        async delete(db: SQLite.SQLiteDatabase, id: number){
            return db.runAsync('DELETE FROM usuarios WHERE id = ?', [id]);
        },
        
        };

    export const dbService ={
        async create(
            db: SQLite.SQLiteDatabase,
            nota: number,
            descricao: string,
            usuarioId: number
        ) {
            return db.runAsync(
                'INSERT INTO comentarios (nota, descricao, usuario_id) VALUES (?, ?, ?)',
                [nota, descricao, usuarioId]
            );
        },

        async getALL(db:SQLite.SQLiteDatabase): Promise<Comentario[]>{
            return db.getAllAsync<Comentario>(
                `SELECT comentarios.*, usuarios.nome AS usuario_nome
                FROM comentarios
                JOIN usuarios ON usuarios.id = comentarios.usuario_id
                ORDER BY comentarios.id DESC`
            );
        },

        async update(
            db: SQLite.SQLiteDatabase,
            id: number,
            novaNota: number,
            novaDescricao: string,
            usuarioId: number
        ){
            return db.runAsync(
                'UPDATE comentarios SET nota = ?, descricao = ? WHERE id = ?',
                [novaNota, novaDescricao, id, usuarioId]
            );
        },

       async delete(db: SQLite.SQLiteDatabase, id: number){
            return db.runAsync('DELETE FROM comentarios WHERE id = ?', [id]);
        },
    }
