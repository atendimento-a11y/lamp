export interface Profile {
  id: string;
  name: string;
}

export interface LampAction {
  id: string;
  profileName: string;
  action: 'Ligou' | 'Desligou';
  timestamp: string; // ISO string
}
