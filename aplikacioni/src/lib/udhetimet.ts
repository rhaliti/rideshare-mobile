export type Udhetim = {
  id: string;
  nisja: string;
  destinacioni: string;
  ora: string;
  vendtakimi: string;
  vende: number;
  shoferId: string;
  shofer: string;
};
export type Kerkese = {
  id: string;
  udhetimId: string;
  udhetarId: string;
  vendtakimi: string;
  status: "pending" | "accepted" | "rejected";
};
export type Njoftim = { id: string; kerkeseId: string; lexuar: boolean; status: Kerkese["status"] };
export const udhetimet: Udhetim[] = [
  { id: "1", nisja: "Prishtinë", destinacioni: "AAB", ora: "08:00", vendtakimi: "Stacioni i autobusëve", vende: 2, shoferId: "demo-driver", shofer: "Dreni" },
  { id: "2", nisja: "Fushë Kosovë", destinacioni: "AAB", ora: "08:15", vendtakimi: "Stacioni kryesor", vende: 1, shoferId: "demo-driver", shofer: "Dreni" },
  { id: "3", nisja: "Lipjan", destinacioni: "AAB", ora: "07:45", vendtakimi: "Qendra e qytetit", vende: 0, shoferId: "demo-driver", shofer: "Dreni" }
];
export function gjejUdhetimin(id: string) { return udhetimet.find(u => u.id === id); }
