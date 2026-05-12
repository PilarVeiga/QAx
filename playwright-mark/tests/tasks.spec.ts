import {test, expect} from '@playwright/test';
import { faker } from '@faker-js/faker';



test('deve poder cadastrar uma nova tarefa', async ({ page, request }) => {

    const taskName = 'Estudar Playwright'
    await request.delete(`http://localhost:3333/helper/tasks/${taskName}`) // Limpa a tarefa criada no teste anterior, garantindo que o teste seja idempotente e não falhe por conta de dados pré-existentes. Elimina a necessidade da biblioteca faker para gerar nomes de tarefas, já que o teste sempre usará o mesmo nome de tarefa "Estudar Playwright", facilitando a manutenção do teste.
    await page.goto('http://localhost:8080')

    // Formas de localizar o input
    const inputTaskName = page.locator('input[class*=InputNewTask]')
    // caso o input tenha uma classe dinâmica, mas com um padrão.
    // No nosso caso, todas as classes do input tem a palavra InputNewTask,
    // então podemos usar o seletor de atributo com *= para selecionar o elemento.

    // Formas de utilizar o fill
    // await inputTaskName.fill(faker.lorem.words()) // preenche o input com o nome da tarefa gerada pelo faker (não recomendado, pois gera uma massa não controlada, dificultando a manutenção do teste)
    await page.fill('#newTask', taskName) // preenche o input usando o id do elemento, que é a forma mais simples e direta de localizar um elemento para preencher um valor.
    // await page.fill('#input[placeholder="Add a new Task"]', 'Estudar Playwright')
    //   -> caso não tenha id no input
    // await page.fill(._listInputNewTask_1y0mp_21, 'Estudar Playwright')
    //   -> caso o input tenha uma classe gerada pelo css modules
    // await page.fill('input[class*=InputNewTask]', 'Estudar Playwright')
    //   -> caso o input tenha uma classe dinâmica, mas com um padrão

    // Formas de clicar no botão
    await page.click('css=button >> text=Create')
    //   -> caso o botão tenha um texto específico, usamos o seletor de texto
    // await page.click('button[class*=ButtonNewTask]')
    //   -> caso o botão tenha uma classe dinâmica com padrão ButtonNewTask
    // await page.click('xpath=//button[contains(text(), "Create")]')
    //   -> usando xpath para localizar o botão pelo texto

    // Forma alternativa: pressionar Enter no input
    // await inputTaskName.press('Enter')
    //   -> simula o Enter no input, caso o cadastro seja feito ao pressionar Enter.
    //      Se o cadastro for feito ao clicar em um botão, usar click no botão.

    // Formas de localizar a tarefa criada
    const targetTask = page.locator(`css=.task-item p >> text='${taskName}'`)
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
    await expect(targetTask).toBeVisible()
    //   -> verifica se a tarefa criada está visível na tela,
    //      confirmando que o cadastro foi realizado com sucesso.
    // await expect(targetTask).toHaveText(taskName)
    //   -> verifica se o texto da tarefa corresponde ao nome esperado.
})



test.only('não deve permitir tarefa duplicada', async ({ page, request }) => {

    const task = {
        name: 'Estudar Playwright',
        is_done: false
    }
    await request.delete(`http://localhost:3333/helper/tasks/${task.name}`) // garante que a tarefa não exista antes do teste, mantendo a idempotência do teste.
    const newTask = await request.post('http://localhost:3333/tasks', {data: task}) // cria a tarefa diretamente via API, garantindo que a tarefa exista para o teste de duplicidade, sem depender da interface do usuário para criar a tarefa.
    expect(newTask.ok()).toBeTruthy() // verifica se a criação da tarefa via API foi bem-sucedida, garantindo que o teste de duplicidade seja válido.
    await page.goto('http://localhost:8080')
    await page.fill('#newTask', task.name)
    await page.click('css=button >> text=Create')

    const errorMessage = page.locator('.swal2-html-container')
    await expect(errorMessage).toHaveText('Task already exists!')
    //   -> verifica se a mensagem de erro "Task already exists!" é exibida,
    //      confirmando que o sistema não permite a criação de tarefas duplicadas.
})