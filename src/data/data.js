export const generateData = (count) => {
  
  return Array.from({ length: count }).map((_, index) => ({
    id: index,
    title: `Element #${index + 1}`,
    description: `Bu ${index + 1}-ci elementin məzmunudur.`
  }));
  
};