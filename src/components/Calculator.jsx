import { useState } from 'react'
import { calculate } from '../calculator.js'

const symbols = {
  add: '+',
  subtract: '−',
  multiply: '×',
  divide: '÷',
  power: '^',
}

export default function Calculator() {
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [op, setOp] = useState('add')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [history, setHistory] = useState([])

  function handleSubmit(event) {
    event.preventDefault()
    setResult(null)
    setError('')

    if (a.trim() === '' || b.trim() === '') {
      setError('Введіть обидва числа')
      return
    }

    try {
      const value = calculate(op, Number(a), Number(b))
      setResult(value)

      const item = {
        id: history.length > 0 ? history[0].id + 1 : 1,
        text: `${a} ${symbols[op]} ${b} = ${value}`,
      }
      setHistory([item, ...history].slice(0, 5))
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div>
      <form className="calculator" onSubmit={handleSubmit}>
        <label>
          Перше число
          <input type="number" step="any" value={a} onChange={(e) => setA(e.target.value)} />
        </label>

        <label>
          Операція
          <select value={op} onChange={(e) => setOp(e.target.value)}>
            <option value="add">+ додати</option>
            <option value="subtract">− відняти</option>
            <option value="multiply">× помножити</option>
            <option value="divide">÷ поділити</option>
            <option value="power">^ піднести до степеня</option>
          </select>
        </label>

        <label>
          Друге число
          <input type="number" step="any" value={b} onChange={(e) => setB(e.target.value)} />
        </label>

        <button type="submit">Обчислити</button>

        {result !== null && <p role="status">Результат: {result}</p>}
        {error && <p role="alert" className="error">Помилка: {error}</p>}
      </form>

      {history.length > 0 && (
        <section className="history">
          <h2>Історія обчислень</h2>
          <ul>
            {history.map((item) => (
              <li key={item.id}>{item.text}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
