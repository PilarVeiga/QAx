import { APIRequestContext } from '@playwright/test';
import { TaskModel } from '../fixtures/task.model';
import { expect } from '@playwright/test';




export async function deleteTaskByHelper(request: APIRequestContext, taskName: string) {
    await request.delete(`http://localhost:3333/helper/tasks/${taskName}`);
}


// chamei de Helper, mas não é um Helper tradicional, é uma função de apoio para realizar ações diretamente via API, facilitando a preparação do estado do sistema para os testes, sem depender da interface do usuário para criar ou limpar dados, garantindo que os testes sejam mais rápidos e confiáveis.
export async function createTaskByHelper(request: APIRequestContext, task: TaskModel) {
    const response = await request.post('http://localhost:3333/tasks', { data: task });
    expect(response.ok()).toBeTruthy() // Verifica se a requisição POST para criar a tarefa foi feita com sucesso, garantindo que a tarefa foi criada corretamente antes de prosseguir com os testes que dependem da existência dessa tarefa.
}