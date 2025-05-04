import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { getStoredData } from "../../Utility/DB";
import BookingCard from "../../Components/BookingCard/BookingCard";
import BookingChart from "../../Components/BookingChart/BookingChart";

const Booking = () => {
  const [bookingList, setBookingList] = useState([]);
  const data = useLoaderData();
  useEffect(() => {
    const storedBookingData = getStoredData();
    const bookingLists = data.filter((b) =>
      storedBookingData.includes(b.registration_number)
    );
    // console.log(bookingLists);

    setBookingList(bookingLists);
  }, []);

  return (
    <section className="w-full lg:max-w-screen-2xl px-5 lg:px-14 my-4 lg:my-8 mx-auto">
      <div className="mb-24">
        {/* {bookingList.map((bookingdata) => (
          <BookingChart bookingdata={bookingdata}></BookingChart>
        ))} */}
        <BookingChart bookingList={bookingList}></BookingChart>
      </div>
      <div>
        <div className="w-[80%] mx-auto text-center mb-16">
          <h2 className="text-3xl font-bold mb-3">My Today Appointments</h2>
          <p className="text-[#363636] ">
            Our platform connects you with verified, experienced doctors across
            various specialties — all at your convenience.
          </p>
        </div>
        {bookingList.map((bookingdata) => (
          <BookingCard bookingdata={bookingdata}></BookingCard>
        ))}
      </div>
    </section>
  );
};

export default Booking;
