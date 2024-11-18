"use client";

import { useState } from "react";
import { Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import axios, { AxiosError } from "axios";
import hash from "hash-it";

import config from "@/src/config.json";
import { sendEmail } from "@/src/helpers/emailHelpers";

import FormBase from "@/src/components/forms/FormBase";
import BackLink from "@/src/components/forms/BackLink";
import EmailInput from "@/src/components/forms/EmailInput";
import PasswordInput from "@/src/components/forms/PasswordInput";
import FormButton from "@/src/components/forms/FormButton";
import NameInput from "@/src/components/forms/NameInput";

/**
 * A registration page for students.
 */
export const isValidName = (name: string) => name.match(".+") != null;
export const isValidEmail = (email: string) => email.match("^z[1-9][0-9]{6}@ad.unsw.edu.au$") != null;
export const isValidPassword = (password: string) => password.match(".+") != null;

const StudentRegistration = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const router = useRouter();

  const handleRegister = async () => {
    const validName = isValidName(name);
    const validEmail = isValidEmail(email);
    const validPassword = isValidPassword(password);
    // Invalid email or password, don't login.
    if (!validName || !validEmail || !validPassword) {
      setErrorMessage("Invalid name, email or password");
      return;
    } else {
      setErrorMessage("");
    }

    // Passwords don't match.
    if (password != confirmPassword) {
      setErrorMessage("Passwords do not match");
      return;
    } else {
      setErrorMessage("");
    }

    const body = {
      email: email,
      name: name,
      z_id: email.slice(0, 8),
      role: "student",
      password: password,
    };

    try {
      const res = await axios.post(
        `${config.BASE_URL}/api/auth/register`,
        body
      );

      localStorage.setItem("email", email);
  
      // Simple hash function for security.
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      localStorage.setItem("code", hash(code).toString());
      localStorage.setItem("userId", res.data.user_id);

      
      sendEmail(email, code);
      
      router.push("/register/confirmation");
    } catch (error) {
      if (error instanceof AxiosError)
        setErrorMessage(error.response?.data?.error);
    }
  };

  return (
    <FormBase>
      <BackLink text="Back to login" link="/login" />
      <Typography
        sx={{
          width: "100%",
          fontSize: "2.5em",
          textAlign: "left",
        }}
      >
        Register as a student
      </Typography>
      <NameInput setName={setName} />
      <EmailInput setEmail={setEmail} />
      <PasswordInput setPassword={setPassword} />
      <PasswordInput
        setPassword={setConfirmPassword}
        placeholder="confirm password"
      />
      <FormButton label="REGISTER" handleClick={handleRegister} />
      <Typography sx={{ color: "red" }} variant="h5">
        {errorMessage}
      </Typography>
    </FormBase>
  );
};

export default StudentRegistration;
