import { User } from "./users";

export interface TaxiAssignment {
 driver: string;
 startDate: string;
 endDate?: string;
}

export interface Taxis {
 _id: string;
 licensePlate: string;
 model: string;
 color: string;
 taxiStatus: 'available' | 'unavailable' | 'on_trip' | 'maintenance';
 driver: User | null;
 currentLocation?: string;
 allAsignations: TaxiAssignment[];
 createdAt?: string;
 updatedAt?: string;
}