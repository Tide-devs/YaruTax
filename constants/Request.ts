import { User } from "./users"

export interface Request {
 _id: string
 customerId: User | null
 driverId?: User | null
 pickupLocation: string
 dropoffLocation: string
 status: 'pending' | 'accepted' | 'in_progress' | 'completed' | 'cancelled'
 collectionTime?: Date | null
 completionTime?: Date | null
 distance?: number
 commentsCancel: {
  user: User
  comment: string
 }[]
 createdAt: Date
 updatedAt: Date
}