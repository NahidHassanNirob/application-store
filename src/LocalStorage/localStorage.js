const getData = () => {
  const storedData = localStorage.getItem("Installed");
  if (storedData) {
    const parsData = JSON.parse(storedData);

    return parsData;
  } else {
    return [];
  }
};

const setData = (id) => {
  const storedData = getData();
  if (storedData.includes(id)) {
    alert("already exist");
    return;
  } else {
    storedData.push(id);
    const data = JSON.stringify(storedData);
    localStorage.setItem("Installed", data);
  }
};
export { getData, setData };
