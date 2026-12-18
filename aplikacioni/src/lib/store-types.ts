import type { Kerkese, Njoftim, Udhetim } from "./udhetimet";
export type Decision = "accepted" | "rejected";
export type NewTrip = Omit<Udhetim, "id" | "shoferId" | "shofer">;
export interface Store {
  trips(): Promise<Udhetim[]>;
  trip(id: string): Promise<Udhetim | undefined>;
  createTrip(user: string, name: string, input: NewTrip): Promise<Udhetim>;
  updateTime(user: string, trip: string, time: string): Promise<Udhetim>;
  request(user: string, trip: string, meeting: string): Promise<Kerkese>;
  requests(user: string): Promise<Kerkese[]>;
  decide(user: string, id: string, decision: Decision): Promise<Kerkese>;
  favorites(user: string): Promise<string[]>;
  favorite(user: string, trip: string): Promise<void>;
  notifications(user: string): Promise<Njoftim[]>;
  read(user: string, id: string): Promise<void>;
}
