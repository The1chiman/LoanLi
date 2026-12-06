// Created once for a new user. The ids match the ones milestones 1-4 saved on loans.
export const DEFAULT_CATEGORIES = [
  { id: 'personal', name: 'Personal', icon: 'person' },
  { id: 'home', name: 'Home', icon: 'home' },
  { id: 'transport', name: 'Transport', icon: 'directions_car' },
  { id: 'education', name: 'Education', icon: 'school' },
]

// Choices in the icon picker: any name from fonts.google.com/icons works.
export const ICONS = [
  'person', 'home', 'directions_car', 'school', 'restaurant', 'medical_services',
  'shopping_bag', 'payments', 'credit_card', 'flight', 'work', 'category',
]
