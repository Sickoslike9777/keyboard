import { SwitchType } from "@/core/audio-engine";
import { KeycapProfile } from "@/core/data/keycaps";

// Прайс-лист (в долларах)
const PRICES = {
  case: {
    aluminum: 120,
    acrylic: 65
  },
  switches: { // Цена за пачку (10 шт)
    blue: 4.5, // Cherry Blue дешевле
    tactile: 5.5,
    linear: 5.0
  },
  keycaps: {
    cherry: 40,
    xda: 35,
    sa: 90 // SA дорогие
  },
  assemblyFee: 25 // Сборка
};

export const calculateTotal = (
  material: 'aluminum' | 'acrylic',
  switches: Record<string, SwitchType>, // карта свитчей
  profile: KeycapProfile
) => {
  // 1. Корпус
  let total = PRICES.case[material];

  // 2. Свитчи (считаем количество каждого типа)
  // Для простоты считаем, что в клавиатуре 60 кнопок
  // Если у нас микс (WASD красные, остальные синие), считаем пачки
  // Упрощенно: (Цена свитча / 10) * 61 кнопка. 
  // Но давай просто возьмем среднюю цену набора для MVP.
  
  // Найдем доминирующий свитч
  const counts: Record<string, number> = { blue: 0, tactile: 0, linear: 0 };
  Object.values(switches).forEach(s => counts[s] = (counts[s] || 0) + 1);
  
  // Добавляем стоимость свитчей (грубо 6 пачек по 10)
  total += (counts.blue / 10) * PRICES.switches.blue;
  total += (counts.tactile / 10) * PRICES.switches.tactile;
  total += (counts.linear / 10) * PRICES.switches.linear;

  // 3. Кейкапы
  total += PRICES.keycaps[profile];

  // 4. Сборка
  total += PRICES.assemblyFee;

  return Math.ceil(total); // Округляем
};