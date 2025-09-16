// js fetching data from an api

fetch("https://jsonplaceholder.typicode.com/posts")
  .then((response) => response.json())
  .then((data) => {
    console.log(data);
  });

const loadData = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const data = response.json();
  return data;
};
