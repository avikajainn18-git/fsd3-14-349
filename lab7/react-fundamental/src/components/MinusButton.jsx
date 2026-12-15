import {useState} from 'react'

const MinusButton = () => {
      const [counter, setCounter] = useState(99);
    const handleClick = () => {
        setCounter(counter -1);
    };
  return (
    <>
          <button style={{ height: '75px',width:'250px',fontSize:'50px'
          }}
              onClick={handleClick}> Clicked {counter}
              
          </button>

    </>
  )
}

export default MinusButton
