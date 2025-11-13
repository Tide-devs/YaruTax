// components/TimeAgoText.tsx
import { useTimeAgo } from '@/hooks/userTimeAgo'
import { Text } from 'react-native'

export const TimeAgoText = ({ date }: { date?: string }) => {
 const timeAgo = date ? useTimeAgo(date) : 'Sin fecha'
 return <Text style={{ fontSize: 12, color: '#6b7280', marginBottom: 8 }}>{timeAgo}</Text>
}