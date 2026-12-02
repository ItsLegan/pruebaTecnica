import { useEffect, useState } from 'react'

// Funciona como useState, pero guarda y recupera el valor desde LocalStorage.
export default function useLocalStorage(clave, valorInicial) {
  const [valor, setValor] = useState(() => {
    try {
      const guardado = localStorage.getItem(clave)
      return guardado ? JSON.parse(guardado) : valorInicial
    } catch {
      // Si el dato está corrupto o LocalStorage no está disponible, se usa el valor inicial.
      return valorInicial
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(clave, JSON.stringify(valor))
    } catch {
      // Sin almacenamiento disponible la aplicación sigue funcionando en memoria.
    }
  }, [clave, valor])

  return [valor, setValor]
}
