import React, { useEffect, useState } from "react";
import { Link, useLoaderData } from "react-router";
import { getStoredData, removeData } from "../../Utility/DB";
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
    setBookingList(bookingLists);
  }, [data]);

  const handleRemove = (regNo) => {
    removeData(regNo);
    setBookingList((prev) =>
      prev.filter((booking) => booking.registration_number !== regNo)
    );
  };

  return (
    <section className="w-full lg:max-w-screen-2xl px-5 lg:px-14 my-4 lg:my-8 mx-auto">
      {bookingList.length === 0 ? (
        <div className="text-center py-20">
          <h2 className="text-4xl font-bold mb-4 text-gray-700">
            No Bookings Found
          </h2>
          <p className="text-gray-500 text-lg">
            You have no appointments scheduled at the moment.
          </p>
          <Link to={"/"}>
            <button className="btn btn-primary mt-4">
              Book an Appointment
            </button>
          </Link>
        </div>
      ) : (
        <>
          <div className="mb-10 lg:mb-24">
            <BookingChart bookingList={bookingList} />
          </div>

          <div>
            <div className="w-[95%] lg:w-[80%] mx-auto text-center mb-8 lg:mb-16">
              <h2 className="text-3xl font-bold mb-3">My Today Appointments</h2>
              <p className="text-[#363636]">
                Our platform connects you with verified, experienced doctors
                across various specialties — all at your convenience.
              </p>
            </div>

            {bookingList.map((bookingdata) => (
              <BookingCard
                key={bookingdata.registration_number}
                bookingdata={bookingdata}
                onRemove={handleRemove}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
};

export default Booking;
