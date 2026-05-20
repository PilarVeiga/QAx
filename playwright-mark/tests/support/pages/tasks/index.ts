import { Page, expect } from '@playwright/test'
import { TaskModel } from '../../../fixtures/task.model.ts'


class TasksPage {
    readonly page: Page

    constructor(page: Page) {
        this.page = page
    }

    async go() {
        await this.page.goto('http://localhost:8080')
    }

    async create(task: TaskModel) {
        const inputTaskName = this.page.locator('input[class*=InputNewTask]')
        await inputTaskName.fill(task.name)
        await this.page.click('css=button >> text=Create')
    }

    async shouldHaveText(taskName:string) {
        const targetTask = this.page.locator(`css=.task-item p >> text='${taskName}'`)
        await expect(targetTask).toBeVisible()
    }

    async taskExists(text: string) {
        const errorMessage = this.page.locator('.swal2-html-container')
        await expect(errorMessage).toHaveText(text)
    }
}

export { TasksPage }