import { signal } from '@preact/signals-react'
import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'

export const currentPath = signal('/')

const NavigateRoute = () => {
  const location = useLocation()
  useEffect(() => {
    currentPath.value = location.pathname
  }, [location])

  return <Outlet />
}

export default NavigateRoute
