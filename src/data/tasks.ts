export interface Task {
  id: number;
  title: string;
  category: string;
  done: boolean;
}

export const tasks: Task[] = [
  { id: 1, title: 'Изучить Vue Router', category: 'Учеба', done: false },
  { id: 2, title: 'Сделать проект на GitHub', category: 'Работа', done: false },
  { id: 3, title: 'Купить продукты', category: 'Личное', done: true },
];