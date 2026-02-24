import { useState } from 'react'
import { Button } from '@indigitalxp/ui-components/Button';
import { Minicart } from '@indigitalxp/core-minicart';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <button onClick={() => setCount((count) => count + 1)}>
        count is {count}
      </button>
      <Button onClick={() => setCount((count) => count + 1)}>
        count is {count}
      </Button>
      <Minicart />
    </>
  )
}

export default App
