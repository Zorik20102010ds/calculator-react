import { describe, it, expect } from 'vitest'
import { add, subtract, multiply, divide, power, calculate } from './calculator.js'

describe('calculator', () => {
  it('додає два додатних числа', () => {
    expect(add(2, 3)).toBe(5)
  })

  it("віднімання дає від'ємний результат", () => {
    expect(subtract(2, 5)).toBe(-3)
  })

  it('множення на нуль дає нуль', () => {
    expect(multiply(7, 0)).toBe(0)
  })

  it('ділення з дробовим результатом', () => {
    expect(divide(1, 4)).toBe(0.25)
  })

  it('ділення на нуль кидає помилку', () => {
    expect(() => divide(10, 0)).toThrow('нуль')
  })

  it('підносить число до степеня', () => {
    expect(power(2, 3)).toBe(8)
  })

  it('число в нульовому степені дає одиницю', () => {
    expect(power(5, 0)).toBe(1)
  })

  it('невідома операція кидає помилку', () => {
    expect(() => calculate('modulo', 2, 3)).toThrow('modulo')
  })

  it.each([
    ['add', 2, 3, 5],
    ['subtract', 10, 4, 6],
    ['multiply', 3, -2, -6],
    ['divide', 9, 3, 3],
    ['power', 2, 10, 1024],
  ])("calculate('%s', %d, %d) = %d", (op, a, b, expected) => {
    expect(calculate(op, a, b)).toBe(expected)
  })
})
