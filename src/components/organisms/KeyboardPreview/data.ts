export type KeyData = {
  id: string;
  label: string;
  width: number;
  type?: 'modifier' | 'alpha' | 'space';
};

export const layout60: KeyData[][] = [
  // Row 1
  [
    { id: 'esc', label: 'Esc', width: 1, type: 'modifier' },
    { id: '1', label: '1', width: 1, type: 'alpha' },
    { id: '2', label: '2', width: 1, type: 'alpha' },
    { id: '3', label: '3', width: 1, type: 'alpha' },
    { id: '4', label: '4', width: 1, type: 'alpha' },
    { id: '5', label: '5', width: 1, type: 'alpha' },
    { id: '6', label: '6', width: 1, type: 'alpha' },
    { id: '7', label: '7', width: 1, type: 'alpha' },
    { id: '8', label: '8', width: 1, type: 'alpha' },
    { id: '9', label: '9', width: 1, type: 'alpha' },
    { id: '0', label: '0', width: 1, type: 'alpha' },
    { id: '-', label: '-', width: 1, type: 'alpha' },
    { id: '=', label: '=', width: 1, type: 'alpha' },
    { id: 'backspace', label: '←', width: 2, type: 'modifier' },
  ],
  // Row 2
  [
    { id: 'tab', label: 'Tab', width: 1.5, type: 'modifier' },
    { id: 'q', label: 'Q', width: 1, type: 'alpha' },
    { id: 'w', label: 'W', width: 1, type: 'alpha' },
    { id: 'e', label: 'E', width: 1, type: 'alpha' },
    { id: 'r', label: 'R', width: 1, type: 'alpha' },
    { id: 't', label: 'T', width: 1, type: 'alpha' },
    { id: 'y', label: 'Y', width: 1, type: 'alpha' },
    { id: 'u', label: 'U', width: 1, type: 'alpha' },
    { id: 'i', label: 'I', width: 1, type: 'alpha' },
    { id: 'o', label: 'O', width: 1, type: 'alpha' },
    { id: 'p', label: 'P', width: 1, type: 'alpha' },
    { id: '[', label: '[', width: 1, type: 'alpha' },
    { id: ']', label: ']', width: 1, type: 'alpha' },
    { id: '\\', label: '\\', width: 1.5, type: 'modifier' },
  ],
  // Row 3
  [
    { id: 'capslock', label: 'Caps', width: 1.75, type: 'modifier' },
    { id: 'a', label: 'A', width: 1, type: 'alpha' },
    { id: 's', label: 'S', width: 1, type: 'alpha' },
    { id: 'd', label: 'D', width: 1, type: 'alpha' },
    { id: 'f', label: 'F', width: 1, type: 'alpha' },
    { id: 'g', label: 'G', width: 1, type: 'alpha' },
    { id: 'h', label: 'H', width: 1, type: 'alpha' },
    { id: 'j', label: 'J', width: 1, type: 'alpha' },
    { id: 'k', label: 'K', width: 1, type: 'alpha' },
    { id: 'l', label: 'L', width: 1, type: 'alpha' },
    { id: ';', label: ';', width: 1, type: 'alpha' },
    { id: "'", label: "'", width: 1, type: 'alpha' },
    { id: 'enter', label: 'Enter', width: 2.25, type: 'modifier' },
  ],
  // Row 4
  [
    { id: 'shift_l', label: 'Shift', width: 2.25, type: 'modifier' },
    { id: 'z', label: 'Z', width: 1, type: 'alpha' },
    { id: 'x', label: 'X', width: 1, type: 'alpha' },
    { id: 'c', label: 'C', width: 1, type: 'alpha' },
    { id: 'v', label: 'V', width: 1, type: 'alpha' },
    { id: 'b', label: 'B', width: 1, type: 'alpha' },
    { id: 'n', label: 'N', width: 1, type: 'alpha' },
    { id: 'm', label: 'M', width: 1, type: 'alpha' },
    { id: ',', label: ',', width: 1, type: 'alpha' },
    { id: '.', label: '.', width: 1, type: 'alpha' },
    { id: '/', label: '/', width: 1, type: 'alpha' },
    { id: 'shift_r', label: 'Shift', width: 2.75, type: 'modifier' },
  ],
  // Row 5
  [
    { id: 'ctrl_l', label: 'Ctrl', width: 1.25, type: 'modifier' },
    { id: 'win', label: 'Win', width: 1.25, type: 'modifier' },
    { id: 'alt_l', label: 'Alt', width: 1.25, type: 'modifier' },
    { id: 'space', label: '', width: 6.25, type: 'space' },
    { id: 'alt_r', label: 'Alt', width: 1.25, type: 'modifier' },
    { id: 'fn', label: 'Fn', width: 1.25, type: 'modifier' },
    { id: 'menu', label: 'Menu', width: 1.25, type: 'modifier' },
    { id: 'ctrl_r', label: 'Ctrl', width: 1.25, type: 'modifier' },
  ]
];