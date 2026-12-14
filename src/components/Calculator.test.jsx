import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Calculator from './Calculator.jsx'

describe('<Calculator />', () => {
  it('показує форму з полями і кнопкою', () => {
    render(<Calculator />)

    expect(screen.getByLabelText('Перше число')).toBeInTheDocument()
    expect(screen.getByLabelText('Друге число')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Обчислити' })).toBeInTheDocument()
  })

  it('обчислює суму', async () => {
    const user = userEvent.setup()
    render(<Calculator />)

    await user.type(screen.getByLabelText('Перше число'), '2')
    await user.type(screen.getByLabelText('Друге число'), '3')
    await user.click(screen.getByRole('button', { name: 'Обчислити' }))

    expect(screen.getByRole('status')).toHaveTextContent('Результат: 5')
  })

  it('множить після вибору операції', async () => {
    const user = userEvent.setup()
    render(<Calculator />)

    await user.type(screen.getByLabelText('Перше число'), '4')
    await user.selectOptions(screen.getByLabelText('Операція'), 'multiply')
    await user.type(screen.getByLabelText('Друге число'), '5')
    await user.click(screen.getByRole('button', { name: 'Обчислити' }))

    expect(screen.getByRole('status')).toHaveTextContent('Результат: 20')
  })

  it('підносить до степеня після вибору операції', async () => {
    const user = userEvent.setup()
    render(<Calculator />)

    await user.type(screen.getByLabelText('Перше число'), '2')
    await user.selectOptions(screen.getByLabelText('Операція'), 'power')
    await user.type(screen.getByLabelText('Друге число'), '5')
    await user.click(screen.getByRole('button', { name: 'Обчислити' }))

    expect(screen.getByRole('status')).toHaveTextContent('Результат: 32')
  })

  it('показує помилку при діленні на нуль', async () => {
    const user = userEvent.setup()
    render(<Calculator />)

    await user.type(screen.getByLabelText('Перше число'), '1')
    await user.selectOptions(screen.getByLabelText('Операція'), 'divide')
    await user.type(screen.getByLabelText('Друге число'), '0')
    await user.click(screen.getByRole('button', { name: 'Обчислити' }))

    expect(screen.getByRole('alert')).toHaveTextContent('нуль')
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('просить ввести обидва числа', async () => {
    const user = userEvent.setup()
    render(<Calculator />)

    await user.type(screen.getByLabelText('Перше число'), '7')
    await user.click(screen.getByRole('button', { name: 'Обчислити' }))

    expect(screen.getByRole('alert')).toHaveTextContent('Введіть обидва числа')
  })

  it('спочатку історії немає', () => {
    render(<Calculator />)

    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })

  it('додає обчислення в історію', async () => {
    const user = userEvent.setup()
    render(<Calculator />)

    await user.type(screen.getByLabelText('Перше число'), '2')
    await user.type(screen.getByLabelText('Друге число'), '3')
    await user.click(screen.getByRole('button', { name: 'Обчислити' }))

    expect(screen.getByRole('heading', { name: 'Історія обчислень' })).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(1)
    expect(screen.getByText('2 + 3 = 5')).toBeInTheDocument()
  })

  it('нове обчислення стає першим у списку', async () => {
    const user = userEvent.setup()
    render(<Calculator />)

    await user.type(screen.getByLabelText('Перше число'), '2')
    await user.type(screen.getByLabelText('Друге число'), '3')
    await user.click(screen.getByRole('button', { name: 'Обчислити' }))

    await user.selectOptions(screen.getByLabelText('Операція'), 'multiply')
    await user.click(screen.getByRole('button', { name: 'Обчислити' }))

    const items = screen.getAllByRole('listitem')

    expect(items).toHaveLength(2)
    expect(items[0]).toHaveTextContent('2 × 3 = 6')
    expect(items[1]).toHaveTextContent('2 + 3 = 5')
  })

  it("зберігає лише п'ять останніх результатів", async () => {
    const user = userEvent.setup()
    render(<Calculator />)

    await user.type(screen.getByLabelText('Друге число'), '1')

    for (let i = 1; i <= 6; i++) {
      await user.clear(screen.getByLabelText('Перше число'))
      await user.type(screen.getByLabelText('Перше число'), String(i))
      await user.click(screen.getByRole('button', { name: 'Обчислити' }))
    }

    const items = screen.getAllByRole('listitem')

    expect(items).toHaveLength(5)
    expect(items[0]).toHaveTextContent('6 + 1 = 7')
    expect(screen.queryByText('1 + 1 = 2')).not.toBeInTheDocument()
  })

  it('помилка не потрапляє в історію', async () => {
    const user = userEvent.setup()
    render(<Calculator />)

    await user.type(screen.getByLabelText('Перше число'), '1')
    await user.selectOptions(screen.getByLabelText('Операція'), 'divide')
    await user.type(screen.getByLabelText('Друге число'), '0')
    await user.click(screen.getByRole('button', { name: 'Обчислити' }))

    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })
})
