import React, {useEffect, useState} from 'react'

const ConsumoApi = () => {

    const [data, setData] =useState("")

    const getData = async () => {
        try {
            const respuesta = await fetch('https://api.sampleapis.com/bears/ale')
            const json = await respuesta.json()
            setData(json)
        } catch (error) {
            setData(error.message)
        }
    }
  
    useEffect(()=>{
        getData()
    },[])
    return (
    <pre>
      {JSON.stringify(data,null,2)}
    </pre>
  )
}

export default ConsumoApi
