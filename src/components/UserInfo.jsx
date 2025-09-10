import { useState } from "react";

const UserInfo = ({ setCurrentStep }) => {
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = new FormData(e.target);

    setErrors({});

    const nameIsValid = validateName(data.get("name"));
    const emailIsValid = validateEmail(data.get("email"));
    const phoneIsValid = validatePhone(data.get("phone"));

    if (
      nameIsValid === false ||
      emailIsValid === false ||
      phoneIsValid === false
    ) {
      return;
    } else {
      setCurrentStep(2);
    }
    // de implementat validarile
    // ...

    // daca validarile au fost cu success, trecem pe pasul urmator
    // if (daca nu sunt erori) {

    // }
  };

  const validateName = (name) => {
    // --- varianta mea ---
    if (name === "") {
      setErrors((prev) => ({
        ...prev,
        name: "This field is required",
      }));
      return false;
    }
    return true;
  };

  const validateEmail = (email) => {
    if (email === "") {
      setErrors((prev) => ({
        ...prev,
        email: "This field is required",
      }));
      return false;
    }
    return true;
  };

  const validatePhone = (phone) => {
    if (phone === "") {
      setErrors((prev) => ({
        ...prev,
        phone: "This field is required",
      }));
      return false;
    }
    return true;
  };

  return (
    <div className="bg-white max-w-sm position: absolute top-25 left-4 right-4 pl-6 pr-4 pb-6 rounded-lg">
      <h1 className="title-md mt-8 mb-3 text-blue-950">Personal info</h1>
      <p className="text-gray-500 mb-3">
        Please provide your name, email address, and phone number.
      </p>
      <form id="personal-info-form" onSubmit={handleSubmit}>
        <div className="name-container">
          <div className="flex items-center justify-between">
            <label htmlFor="name" className="text-blue-950 body-md-regular">
              Name
            </label>
            {errors.name ? (
              <p className=" text-red-500">{errors.name}</p>
            ) : null}
          </div>
          <input
            id="name"
            type="text"
            name="name"
            className={`input mb-3 p-2 w-75 rounded-sm 
              ${
                errors.name
                  ? "border border-red-500"
                  : "border border-purple-200"
              }`}
            placeholder="e.g. Stephen King"
          />
          <br />
        </div>
        <div className="email-container">
          <div className="flex items-center justify-between">
            <label htmlFor="email" className="text-blue-950 body-md-regular">
              Email Address
            </label>
            {errors.email ? (
              <p className=" text-red-500">{errors.email}</p>
            ) : null}
          </div>
          <input
            id="email"
            type="email"
            name="email"
            className={`input mb-3 p-2 w-75 rounded-sm 
              ${
                errors.email
                  ? "border border-red-500"
                  : "border border-purple-200"
              }`}
            placeholder="e.g. stephenking@lorem.com "
          />
          <br />
        </div>
        <div className="phone-container">
          <div className="flex items-center justify-between">
            <label htmlFor="phone" className="text-blue-950 body-md-regular">
              Phone Number
            </label>
            {errors.phone ? (
              <p className=" text-red-500">{errors.phone}</p>
            ) : null}
          </div>
          <input
            id="phone"
            type="tel"
            name="phone"
            className={`input mb-3 p-2 w-75 rounded-sm 
              ${
                errors.phone
                  ? "border border-red-500"
                  : "border border-purple-200"
              }`}
            placeholder="e.g. +1 234 567 890"
          />
          <br />
        </div>
      </form>
    </div>
  );
};

export default UserInfo;
