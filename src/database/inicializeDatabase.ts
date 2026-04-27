import { type SQLiteDatabase } from 'expo-sqlite';

export async function InicializeDatabase(database: SQLiteDatabase){

    await database.execAsync(`
        CREATE TABLE IF NOT EXISTS tarefas (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            data DATE NOT NULL,
            hora TIME,
            complemento TEXT,
            concluida BOOLEAN NOT NULL DEFAULT 0,
            repetir BOOLEAN NOT NULL DEFAULT 0
        );
        `)
}