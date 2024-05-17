const list = [
  { id: 1, name: "Example 1" },
  { id: 2, name: "Example 2" },
  { id: 3, name: "Example 3" },
];

const getAll = () => {
  return list;
};

const getById = (id: string | number) => {
  return list.find((example) => example.id == id);
};

export const exampleService = {
  getAll,
  getById,
};
