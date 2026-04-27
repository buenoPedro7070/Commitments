import { useSQLiteContext } from "expo-sqlite";

export type Tarefa = {
    id: number;
    nome: string;
    data: Date;
    hora: string;
    complemento: Text;
    concluida: boolean;
    repetir: boolean;
}

export function useTarefaDatabase() {
    const database = useSQLiteContext()

    async function create(data:Omit<Tarefa, 'id'>) {

        const statement = await database.prepareAsync(`
            INSERT INTO tarefas (nome, data, hora, complemento, concluida, repetir)
            VALUES (?, ?, ?, ?, ?, ?);
        `)

        try {
            

            
        } catch (error) {
            return error
        }
    }
}