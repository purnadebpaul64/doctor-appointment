const getStoredData = () => {
  const getStoredDataStr = localStorage.getItem("bookingList");
  if (getStoredDataStr) {
    const storeBookingData = JSON.parse(getStoredDataStr);
    return storeBookingData;
  } else return [];
};

const addData = (reg) => {
  const storeBookingData = getStoredData();
  if (storeBookingData.includes(reg)) {
    alert("already added");
  } else {
    storeBookingData.push(reg);
    const data = JSON.stringify(storeBookingData);
    localStorage.setItem("bookingList", data);
  }
};

export { getStoredData, addData };
