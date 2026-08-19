import React, { useState, useEffect, useCallback, useRef } from "react";

import { mockDb } from "../../../data/mockDB";

import "./ComplexForm.css";
import { FormField } from "./FormField";

import { useDebouncedValidation } from "../../../hooks/useDebouncedValidation";

const ComplexForm = () => {
  const [complexForm, setComplexForm] = useState({
    email: "",
    userName: "",
    password: "",
    firstName: "",
    lastName: "",
    bio: "",
  });

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [saveStatus, setSaveStatus] = useState("");

  const isInitialLoad = useRef(true);

  const checkEmail = useCallback(async (email) => {
    await new Promise((res) => setTimeout(res, 500));

    const user = mockDb.users.find((user) => user.email === email);

    if (user) {
      return "email already exists";
    }

    return "";
  }, []);

  const validateEmail = useCallback((email) => {
    if (!email) {
      return "Email is required";
    }

    if (!email.includes("@")) {
      return "Please enter a valid email address";
    }

    return "";
  }, []);

  useDebouncedValidation(complexForm.email, async (value) => {
    const error = validateEmail(value);

    if (error) {
      setErrors((prev) => ({
        ...prev,
        email: error,
      }));
      return;
    }

    const asyncError = await checkEmail(value);

    setErrors((prev) => ({
      ...prev,
      email: asyncError,
    }));
  });

  const checkUsername = useCallback(async (userName) => {
    await new Promise((res) => setTimeout(res, 500));

    const user = mockDb.users.find((user) => user.userName === userName);

    if (user) {
      return "Username already exists";
    }

    return "";
  }, []);

  const validateUsername = useCallback((userName) => {
    const regex = /^[a-zA-Z0-9_]+$/;

    if (!userName) {
      return "Username is required";
    }

    if (userName.length < 3) {
      return "Username must be at least 3 characters";
    }

    if (!regex.test(userName)) {
      return "Username can only contain letters, numbers and underscores";
    }

    return "";
  }, []);

  useDebouncedValidation(complexForm.userName, async (value) => {
    const error = validateUsername(value);

    if (error) {
      setErrors((prev) => ({
        ...prev,
        userName: error,
      }));
      return;
    }

    const asyncError = await checkUsername(value);

    setErrors((prev) => ({
      ...prev,
      userName: asyncError,
    }));
  });

  const validatePassword = useCallback((password) => {
    const regexLetter = /[A-Z]/;
    const regexNumber = /[0-9]/;

    if (!password) {
      return "Password is required";
    }

    if (password.length < 8) {
      return "Password must be at least 8 characters";
    }

    if (!regexLetter.test(password)) {
      return "Password must contain at least one uppercase letter";
    }

    if (!regexNumber.test(password)) {
      return "Password must contain at least one number";
    }

    return "";
  }, []);

  useDebouncedValidation(complexForm.password, (value) => {
    const error = validatePassword(value);

    setErrors((prev) => ({
      ...prev,
      password: error,
    }));
  });

  const validateFirstName = useCallback((firstName) => {
    if (!firstName) {
      return "First name is required";
    }

    return "";
  }, []);

  useDebouncedValidation(complexForm.firstName, (value) => {
    const error = validateFirstName(value);

    setErrors((prev) => ({
      ...prev,
      firstName: error,
    }));
  });

  const validateLastName = useCallback((lastName) => {
    if (!lastName) {
      return "Last name is required";
    }

    return "";
  }, []);

  useDebouncedValidation(complexForm.lastName, (value) => {
    const error = validateLastName(value);

    setErrors((prev) => ({
      ...prev,
      lastName: error,
    }));
  });

  const validateBio = useCallback((bio) => {
    if (!bio) {
      return "Bio is required";
    }

    return "";
  }, []);

  useDebouncedValidation(complexForm.bio, (value) => {
    const error = validateBio(value);

    setErrors((prev) => ({
      ...prev,
      bio: error,
    }));
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isFormValid()) {
      return;
    }

    setSubmitError("");

    try {
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          const success = Math.random() > 0.3;

          if (success) {
            resolve();
          } else {
            reject(new Error("Network error"));
          }
        }, 1000);
      });

      console.log("Form submitted:", complexForm);

      localStorage.removeItem("complexForm");

      setComplexForm({
        email: "",
        userName: "",
        password: "",
        firstName: "",
        lastName: "",
        bio: "",
      });

      setErrors({});
      setSaveStatus("");
    } catch (error) {
      setSubmitError("Submission failed. Please try again.");
    }
  };

  useEffect(() => {
    if (isInitialLoad.current) {
      return;
    }

    const dataToSave = {
      email: complexForm.email,
      userName: complexForm.userName,
      firstName: complexForm.firstName,
      lastName: complexForm.lastName,
      bio: complexForm.bio,
    };

    setSaveStatus("Saving...");

    const id = setTimeout(() => {
      localStorage.setItem("complexForm", JSON.stringify(dataToSave));

      setSaveStatus("Saved");
    }, 1000);

    return () => clearTimeout(id);
  }, [
    complexForm.email,
    complexForm.userName,
    complexForm.firstName,
    complexForm.lastName,
    complexForm.bio,
  ]);

  useEffect(() => {
    const savedForm = localStorage.getItem("complexForm");

    if (savedForm) {
      try {
        const parsedForm = JSON.parse(savedForm);

        setComplexForm((prev) => ({
          ...prev,
          email: parsedForm.email || "",
          userName: parsedForm.userName || "",
          firstName: parsedForm.firstName || "",
          lastName: parsedForm.lastName || "",
          bio: parsedForm.bio || "",

          password: "",
        }));
      } catch (error) {
        console.log("Failed to load saved form");
      }
    }

    isInitialLoad.current = false;
  }, []);

  const isFormValid = () => {
    return (
      Object.values(complexForm).every((value) => value.trim()) &&
      Object.keys(complexForm).every((field) => !errors[field])
    );
  };

  return (
    <div className="form-page">
      <div className="form-container">
        <div className="form-header">
          <h1>Create Profile</h1>

          <p>Create your profile by filling in the form below.</p>
        </div>

        <form onSubmit={handleSubmit} className="profile-form">
          <FormField
            label="Email"
            id="email"
            type="email"
            placeholder="example@email.com"
            value={complexForm.email}
            onChange={(e) => {
              setComplexForm({
                ...complexForm,
                email: e.target.value,
              });
            }}
            error={errors.email}
          />

          <FormField
            label="Username"
            id="username"
            type="text"
            placeholder="username"
            value={complexForm.userName}
            onChange={(e) => {
              setComplexForm({
                ...complexForm,
                userName: e.target.value,
              });
            }}
            error={errors.userName}
          />

          <FormField
            label="Password"
            id="password"
            type="password"
            placeholder="Enter your password"
            value={complexForm.password}
            onChange={(e) => {
              setComplexForm({
                ...complexForm,
                password: e.target.value,
              });
            }}
            error={errors.password}
          />

          <FormField
            label="First Name"
            id="firstName"
            type="text"
            placeholder="First name"
            value={complexForm.firstName}
            onChange={(e) => {
              setComplexForm({
                ...complexForm,
                firstName: e.target.value,
              });
            }}
            error={errors.firstName}
          />

          <FormField
            label="Last Name"
            id="lastName"
            type="text"
            placeholder="Last name"
            value={complexForm.lastName}
            onChange={(e) => {
              setComplexForm({
                ...complexForm,
                lastName: e.target.value,
              });
            }}
            error={errors.lastName}
          />

          <div className="form-group">
            <label htmlFor="bio">Bio</label>

            <textarea
              id="bio"
              rows={5}
              placeholder="Tell us about yourself..."
              value={complexForm.bio}
              onChange={(e) => {
                setComplexForm({
                  ...complexForm,
                  bio: e.target.value,
                });
              }}
            />

            {errors.bio && <p className="error-message">{errors.bio}</p>}

            {complexForm.bio && !errors.bio && (
              <p className="success-message">✓ Valid</p>
            )}
          </div>

          <button
            type="submit"
            disabled={!isFormValid()}
            className="submit-button"
          >
            Submit
          </button>

          {submitError && (
            <p className="error-message submit-error">{submitError}</p>
          )}

          {saveStatus && <p className="save-status">{saveStatus}</p>}
        </form>
      </div>
    </div>
  );
};

export default ComplexForm;
