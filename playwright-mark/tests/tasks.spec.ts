import {test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { TaskModel } from './fixtures/task.model';
import { createTaskByHelper, deleteTaskByHelper } from './support/helpers';
import { TasksPage } from './support/pages/tasks/index.ts';

test.describe.configure({ mode: 'serial' });

// interface TaskModel {
//     name: string;
//     is_done: boolean
// }
// a interface fica em fixtures

// As funções devem ficar na pasta de suporte no arquivo correspondente, neste caso, helpers.ts, para manter a organização do projeto e seguir as boas práticas de estruturação de código, separando as funções de apoio dos testes propriamente ditos. Isso facilita a manutenção e reutilização dessas funções em diferentes testes, além de manter os arquivos de teste mais limpos e focados apenas na lógica dos testes. 
// async function deleteTaskByHelper(request: APIRequestContext, taskName: string) {
//     await request.delete(`http://localhost:3333/helper/tasks/${taskName}`);
// }


// // chamei de Helper, mas não é um Helper tradicional, é uma função de apoio para realizar ações diretamente via API, facilitando a preparação do estado do sistema para os testes, sem depender da interface do usuário para criar ou limpar dados, garantindo que os testes sejam mais rápidos e confiáveis.
// async function createTaskByHelper(request: APIRequestContext, task: TaskModel) {
//     const response = await request.post('http://localhost:3333/tasks', { data: task });
//     expect(response.ok()).toBeTruthy() // Verifica se a requisição POST para criar a tarefa foi feita com sucesso, garantindo que a tarefa foi criada corretamente antes de prosseguir com os testes que dependem da existência dessa tarefa.
// }

test('deve poder cadastrar uma nova tarefa', async ({ page, request }) => {

    const task: TaskModel = {
        name: 'Estudar Playwright',
        is_done: false
    }

    // const taskName = 'Estudar Playwright'
    await deleteTaskByHelper(request, task.name) // Limpa a tarefa criada no teste anterior, garantindo que o teste seja idempotente e não falhe por conta de dados pré-existentes. Elimina a necessidade da biblioteca faker para gerar nomes de tarefas, já que o teste sempre usará o mesmo nome de tarefa "Estudar Playwright", facilitando a manutenção do teste.
    
    // Vamos encapsular as 3 próximas em uma função de apoio, para evitar repetição de código e manter os testes mais limpos e focados na lógica dos testes, sem se preocupar com a preparação do estado do sistema.
    // elas ficarão em support/pages/tasks/index.ts, para manter a organização do projeto seguindo a estrutura de pastas proposta, onde as páginas de suporte ficam em support/pages e as funções de apoio ficam em support/helpers.
    // são elas:
    // --> const inputTaskName = page.locator('input[class*=InputNewTask]')
    // --> await inputTaskName.fill(task.name)
    // --> await page.click('css=button >> text=Create')

    // await page.goto('http://localhost:8080')

    // Formas de localizar o input
    // const inputTaskName = page.locator('input[class*=InputNewTask]')
    // caso o input tenha uma classe dinâmica, mas com um padrão.
    // No nosso caso, todas as classes do input tem a palavra InputNewTask,
    // então podemos usar o seletor de atributo com *= para selecionar o elemento.

    // Formas de utilizar o fill
    // await inputTaskName.fill(faker.lorem.words()) // preenche o input com o nome da tarefa gerada pelo faker (não recomendado, pois gera uma massa não controlada, dificultando a manutenção do teste)
    // await page.fill('#newTask', task.name) // preenche o input usando o id do elemento, que é a forma mais simples e direta de localizar um elemento para preencher um valor.
    // await page.fill('#input[placeholder="Add a new Task"]', 'Estudar Playwright')
    //   -> caso não tenha id no input
    // await page.fill(._listInputNewTask_1y0mp_21, 'Estudar Playwright')
    //   -> caso o input tenha uma classe gerada pelo css modules
    // await page.fill('input[class*=InputNewTask]', 'Estudar Playwright')
    //   -> caso o input tenha uma classe dinâmica, mas com um padrão

    // Formas de clicar no botão
    // await page.click('css=button >> text=Create')
    //   -> caso o botão tenha um texto específico, usamos o seletor de texto
    // await page.click('button[class*=ButtonNewTask]')
    //   -> caso o botão tenha uma classe dinâmica com padrão ButtonNewTask
    // await page.click('xpath=//button[contains(text(), "Create")]')
    //   -> usando xpath para localizar o botão pelo texto

    // Forma alternativa: pressionar Enter no input
    // await inputTaskName.press('Enter')
    //   -> simula o Enter no input, caso o cadastro seja feito ao pressionar Enter.
    //      Se o cadastro for feito ao clicar em um botão, usar click no botão.

    const tasksPage = new TasksPage(page)
    await tasksPage.go()
    await tasksPage.create(task)
    await tasksPage.shouldHaveText(task.name)

    // Formas de localizar a tarefa criada
    // const targetTask = page.locator(`css=.task-item p >> text='${task.name}'`)
    //   -> seletor CSS que combina a classe do item da tarefa e o texto,
    //      garantindo que estamos selecionando o elemento correto,
    //      mesmo que haja outros elementos com o mesmo texto na página.
    // const targetTask = page.getByTestId('task-item')
    //   -> usando data-testid, prática recomendada para testes,
    //      pois não depende da estrutura ou estilo da página.
    // const targetTask = page.locator(`text=${taskName}`)
    //   -> localiza a tarefa usando apenas o texto do nome.
    // const targetTask = page.locator('css=.task-item p >> text='+ taskName)
    //   -> mesmo seletor CSS, mas com concatenação de string.

    // Formas de verificar a tarefa
    // await expect(targetTask).toBeVisible()
    //   -> verifica se a tarefa criada está visível na tela,
    //      confirmando que o cadastro foi realizado com sucesso.
    // await expect(targetTask).toHaveText(taskName)
    //   -> verifica se o texto da tarefa corresponde ao nome esperado.
})



test('não deve permitir tarefa duplicada', async ({ page, request }) => {

    const task: TaskModel = {
        name: 'Estudar Playwright',
        is_done: false
    }
    await deleteTaskByHelper(request, task.name) // garante que a tarefa não exista antes do teste, mantendo a idempotência do teste.
    await createTaskByHelper(request, task) // cria a tarefa diretamente via API, garantindo que a tarefa exista para o teste de duplicidade, sem depender da interface do usuário para criar a tarefa.
    const tasksPage = new TasksPage(page)
    await tasksPage.go()
    // await page.fill('#newTask', task.name)
    // await page.click('css=button >> text=Create')
    await tasksPage.create(task)
    await tasksPage.taskExists("Task already exists!")
    // const errorMessage = page.locator('.swal2-html-container')
    // await expect(errorMessage).toHaveText('Task already exists!')
    //   -> verifica se a mensagem de erro "Task already exists!" é exibida,
    //      confirmando que o sistema não permite a criação de tarefas duplicadas.
})



test('deve permitir marcar uma tarefa como concluída', async ({ page, request }) => {

    const task: TaskModel = {
        name: 'Estudar Playwright',
        is_done: false
    }
    await deleteTaskByHelper(request, task.name)
    await createTaskByHelper(request, task)
    const tasksPage = new TasksPage(page)
    await tasksPage.go()
    const targetTask = page.locator('.task-item', { hasText: task.name })
    await expect(targetTask).toBeVisible() // verifica se a tarefa criada está visível na tela, confirmando que a tarefa foi criada com sucesso antes de tentar marcá-la como concluída.
    const toggleButton = targetTask.locator('button[class*=listItemToggle]')
    await toggleButton.click() // marca a tarefa como concluída
    await expect(toggleButton).toHaveClass(/_listItemToggleSelected_/) // verifica se a tarefa foi marcada como concluída, confirmando que a funcionalidade de marcar como concluída está funcionando corretamente.
})


