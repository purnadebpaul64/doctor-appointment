import { toast } from "react-toastify";
const notify = () => toast.error("Appointment Already Added");
const notify2 = () => toast.success("Appointment Added Successfully");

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
    notify();
  } else {
    storeBookingData.push(reg);
    const data = JSON.stringify(storeBookingData);
    localStorage.setItem("bookingList", data);
    notify2();
  }
};

const removeData = (reg) => {
  const storeBookingData = getStoredData();
  const updatedData = storeBookingData.filter((item) => item !== reg);
  localStorage.setItem("bookingList", JSON.stringify(updatedData));
};

export { getStoredData, addData, removeData };
