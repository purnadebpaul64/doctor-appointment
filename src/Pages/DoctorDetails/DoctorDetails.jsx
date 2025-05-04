import { useLoaderData, useParams, useNavigate, Navigate } from "react-router";
import { FaRegRegistered } from "react-icons/fa6";
import { addData } from "../../Utility/DB";
import { toast } from "react-toastify";

const DoctorDetails = () => {
  const { reg } = useParams();
  const doctorDetails = useLoaderData();
  const doctor = doctorDetails.find(
    (doctor) => doctor.registration_number === reg
  );
  const {
    image,
    name,
    education,
    registration_number,
    speciality,
    workplace,
    availability_days,
    availability,
    fee,
    summary,
  } = doctor;

  const navigate = useNavigate();
  const handleBookingButton = (reg) => {
    addData(reg);
    navigate("/bookings");
  };

  const notify = () => toast.success("Appointment Added Succesfully");
  return (
    <section className="w-full lg:max-w-screen-2xl px-5 lg:px-14 my-4 lg:my-8 mx-auto">
      <div className="p-4 lg:p-12 bg-white rounded-3xl text-center">
        <h1 className="text-3xl font-bold pb-3">Doctor’s Profile Details</h1>
        <p>{summary}</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 bg-white rounded-3xl p-6 mt-5 items-center">
        <div className="col-span-1">
          <img className="rounded-2xl" src={image} alt="" />
        </div>
        <div className="col-span-2 space-y-4">
          <h2 className="text-3xl font-bold">{name}</h2>
          <div className="text-[#6f6f6f]">
            <p>{education}</p>
            <p>{speciality}</p>
          </div>
          <div>
            <p className="text-[#6f6f6f]">Working at</p>
            <p className="font-bold">{workplace}</p>
          </div>
          <div className="flex gap-2 text-[#6f6f6f] text-base items-center py-3 border-y-2 border-dashed border-[#cfcfcf]">
            <FaRegRegistered />
            <p>Reg No: {registration_number}</p>
          </div>
          <div className="lg:flex gap-2">
            <p>
              <strong>Availability</strong>
            </p>
            {availability_days.map((day) => (
              <div className="badge badge-soft badge-warning mr-2 mt-2 lg:mr-0 lg:mt-0">
                {day}
              </div>
            ))}
          </div>
          <div className="lg:flex gap-2">
            <p>
              <strong>Consultation Fee:</strong>
            </p>
            <p>
              <strong className="text-[#176AE5]">Taka:{fee}</strong>
            </p>
            <p className="text-[#6f6f6f]">
              (incl. Vat)
              <span className="text-[#176AE5]"> Per consultation</span>
            </p>
          </div>
        </div>
      </div>
      <div className="p-4 lg:p-12 bg-white rounded-3xl text-center mt-5">
        <h3 className="text-3xl font-bold mb-5">Book an Appointment</h3>
        <div className="py-3 border-y-2 border-dashed border-[#cfcfcf] flex justify-between">
          <p>
            <strong>Availability</strong>
          </p>
          {availability ? (
            <div className="badge badge-soft badge-success">
              Doctor Available Today
            </div>
          ) : (
            <div className="badge badge-soft badge-warning">
              Doctor Not Available Today
            </div>
          )}
        </div>
        <div
          role="alert"
          className="alert alert-warning bg-[#fff5e5] text-[#ffa000] rounded-full py-1 mt-5"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 shrink-0 stroke-current"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
          <span>
            Due to high patient volume, we are currently accepting appointments
            for today only. We appreciate your understanding and cooperation.
          </span>
        </div>
        <button
          onClick={() => handleBookingButton(reg)}
          class="btn btn-primary w-full rounded-full mt-5"
        >
          Book Appointment Now
        </button>
      </div>
    </section>
  );
};

export default DoctorDetails;
