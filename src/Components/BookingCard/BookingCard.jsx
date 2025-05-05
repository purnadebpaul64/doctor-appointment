import React from "react";
import { toast } from "react-toastify";

const BookingCard = ({ bookingdata, onRemove }) => {
  const { registration_number, name, education, speciality, fee } = bookingdata;

  const handleCancel = () => {
    onRemove(registration_number);
  };

  const notify = () => toast.error("Appointment Cancelled Succesfully");

  return (
    <div className="bg-white p-5 rounded-3xl mb-5">
      <div className="lg:flex items-center justify-between">
        <div className="pb-3 lg:pb-0">
          <h2 className="text-2xl font-bold mb-2">{name}</h2>
          <p className="text-[#6f6f6f]">
            {education} - {speciality}
          </p>
        </div>
        <p className="text-[#6f6f6f]">Appoinment Fee: {fee} + Vat</p>
      </div>
      <div className="border-1 border-dashed border-[#cfcfcf] my-3"></div>
      <button
        onClick={() => {
          handleCancel();
          notify();
        }}
        className="mt-2 btn btn-outline btn-error w-full text-xl font-semibold rounded-full"
      >
        Cancel Appointment
      </button>
    </div>
  );
};

export default BookingCard;
