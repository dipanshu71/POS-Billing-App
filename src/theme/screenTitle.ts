// SCREEN / ROUTE TITLE
export const getScreenTitle = (routeName: string) => {
  return routeName
    .toLowerCase()
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

// HELLO WORLD → hello world
export const toLowerText = (text: string): string => {
  return text.toLowerCase();
};

// hello world → HELLO WORLD
export const toUpperText = (text: string): string => {
  return text.toUpperCase();
};

// Toggle case (HELLO ↔ hello)
export const toggleCase = (text: string): string => {
  return text === text.toUpperCase()
    ? text.toLowerCase()
    : text.toUpperCase();
};

// hello sir → Hello Sir
export const toTitleCase = (text: string): string => {
  return text
    .toLowerCase()
    .split(' ')
    .map(word =>
      word
        ? word.charAt(0).toUpperCase() + word.slice(1)
        : ''
    )
    .join(' ');
};
