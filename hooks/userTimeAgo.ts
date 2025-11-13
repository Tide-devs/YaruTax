import { useEffect, useState } from 'react'

export function useTimeAgo(dateString: string | Date) {
 const [timeAgo, setTimeAgo] = useState('')

 const getTimeAgo = (date: Date) => {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000)

  if (seconds < 60) return 'justo ahora'
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `hace ${minutes} min`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `hace ${hours} h`
  const days = Math.floor(hours / 24)
  if (days < 30) return `hace ${days} d`
  const months = Math.floor(days / 30)
  if (months < 12) return `hace ${months} mes${months > 1 ? 'es' : ''}`
  const years = Math.floor(months / 12)
  return `hace ${years} año${years > 1 ? 's' : ''}`
 }

 const formatHour = (date: Date) => {
  return date.toLocaleTimeString('es-CO', {
   hour: '2-digit',
   minute: '2-digit',
   hour12: true
  }).replace('.', '') // limpia formato tipo "a. m."
 }

 useEffect(() => {
  const date = new Date(dateString)
  const update = () => {
   const ago = getTimeAgo(date)
   const hour = formatHour(date)
   setTimeAgo(`${ago} — ${hour}`)
  }

  update()
  const interval = setInterval(update, 60000)
  return () => clearInterval(interval)
 }, [dateString])

 return timeAgo
}