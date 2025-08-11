import { useState, useRef, useCallback, useEffect} from 'react'
import './App.css'

interface UserData {
  name: string,
  id: number
}
interface PostData{
  title: string
}
function App() {

  const [count, setCount] = useState(0)
  const [data, setData] = useState<UserData[]>([])
  const [newData, setNewData ] = useState<UserData>()

  const addCount = () => {
    setCount(count => count + 1)
  }

  const removeCount = () => {
    setCount(count => count - 1)
  }

  const fetchData = async (param: string) => {
    await fetch(`https://jsonplaceholder.typicode.com/${param}`)
    .then(response => response.json())
    .then(res => setData(res))
  }

  const postData = async (body:UserData)=>{
    await fetch('https://jsonplaceholder.typicode.com/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(body)
    })
    .then(response => response.json())
    .then(res => {setNewData(res)})
  }

  const updateData = async (body: UserData) => {
    await fetch(`https://jsonplaceholder.typicode.com/users/${body.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(body)
    })
    .then(response => response.json())
    .then(res => {setNewData(res)})
  }


  useEffect(() => {
    fetchData('users')
  }, [newData])


  return (
    <>
      <div className='App'>
        {
         data?.map((infoData) =>
            <div style={{ display: 'flex'}}>
              <h6 style={{color: 'white'}}>{infoData?.name}</h6> <button onClick={() => updateData(infoData)}>Update</button>
            </div>
          )
        }
        <div data-testId={'counter'}>
          <h1>{count}</h1>
        </div>
        <div>
          <button onClick={addCount}>
            add Count
          </button>
          <button onClick={removeCount}>
            remove count
          </button>

        </div>
        <div>
          <button onClick={() => fetchData('users')}>
            Fetch Users
          </button>

          <button onClick={() => postData({
            id:2,
            name: 'sample test'
          })}>
            Post Data
          </button>
        </div>
      </div>




    </>
  )
}

export default App
