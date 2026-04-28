import {test, expect} from '@playwright/test';
import { faker } from '@faker-js/faker';

test('deve poder cadastrar uma nova tarefa', async ({ page }) => {
    await page.goto('http://localhost:8080')

    // Formas de localizar o input
    const inputTaskName = page.locator('input[class*=InputNewTask]')
    // caso o input tenha uma classe dinâmica, mas com um padrão.
    // No nosso caso, todas as classes do input tem a palavra InputNewTask,
    // então podemos usar o seletor de atributo com *= para selecionar o elemento.

    // Formas de utilizar o fill
    await inputTaskName.fill(faker.lorem.words()) // preenche o input com o nome da tarefa gerado
    // await page.fill('#newTask', 'Estudar Playwright')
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
})