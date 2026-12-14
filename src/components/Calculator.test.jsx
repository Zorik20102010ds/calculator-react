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
})
