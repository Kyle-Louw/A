export interface Dish {
  id: string;
  name: string;
  category: 'starters' | 'main_course' | 'desserts';
  description: string;
  price: string;
}

export const dishes: Dish[] = [
  { id: '1', name: 'Margherita Pizza', category: 'main_course', description: 'Fresh tomato and mozzarella', price: '$12.99' },
  { id: '2', name: 'Garlic Bread', category: 'starters', description: 'Crispy bread with garlic butter', price: '$6.99' },
  { id: '3', name: 'Caesar Salad', category: 'starters', description: 'Romaine lettuce with parmesan', price: '$8.99' },
  { id: '4', name: 'Grilled Salmon', category: 'main_course', description: 'Fresh salmon with lemon sauce', price: '$18.99' },
  { id: '5', name: 'Chocolate Cake', category: 'desserts', description: 'Rich and decadent chocolate', price: '$7.99' },
  { id: '6', name: 'Tiramisu', category: 'desserts', description: 'Classic Italian dessert', price: '$8.99' },
];
