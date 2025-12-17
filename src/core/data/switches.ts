import { SwitchType } from "@/core/audio-engine";

export interface SwitchModel {
  id: SwitchType;
  name: string;
  type: 'Linear' | 'Tactile' | 'Clicky';
  description: string;
  color: string; // Цвет стема (крестика)
}

export const SWITCHES: SwitchModel[] = [
  {
    id: 'blue',
    name: 'MX Blue',
    type: 'Clicky',
    description: 'Громкий клик, ощутимая отдача',
    color: 'bg-blue-500' 
  },
  {
    id: 'tactile',
    name: 'MX Brown',
    type: 'Tactile',
    description: 'Тихий, но с тактильным бугорком',
    color: 'bg-amber-700'
  },
  {
    id: 'linear',
    name: 'MX Red',
    type: 'Linear',
    description: 'Плавный ход, тихие, для игр',
    color: 'bg-red-600'
  }
];