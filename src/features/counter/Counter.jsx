import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment, reset } from './counterSlice'
import './Counter.css'

export function Counter() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  return (
    <div className="counter-wrap">
      <h2>Redux Counter</h2>

      <div className="counter-value">{count}</div>

      <div className="counter-actions">
        <button
          className="btn btn-inc"
          onClick={() => dispatch(increment())}
        >
          +
        </button>

        <button
          className="btn btn-dec"
          onClick={() => dispatch(decrement())}
        >
          -
        </button>

        <button
          className="btn btn-reset"
          onClick={() => dispatch(reset())}
        >
          Reset
        </button>
      </div>
    </div>
  )
}
