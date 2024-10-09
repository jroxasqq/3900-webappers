'use server';

import config from "@/src/config.json";
import { Classroom, ClassroomSummary, User } from "@/types";
import axios from "axios";
import { useAppContext } from "./context";

const nodemailer = require('nodemailer');
const transporter = nodemailer.createTransport({
  service: "Gmail",
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: 'catalyst.tutorials.unsw@gmail.com',
    pass: 'plodntixonixdegq'
  },
});

export const sendEmail = (email: string, code: string) => {
  const mailOptions = {
    from: 'catalyst.tutorials.unsw@gmail.com',
    to: email,
    subject: 'Catalyst registeration 6-digit code',
    text: `Your code is ${code}`,
  };

  transporter.sendMail(mailOptions, (error: Error, info: { response: any; }) => {
    if (error) {
      console.error(error);
    } else {
      console.log('Email sent:', info.response);
    }
  });
}

export const fetchClassroom = async (classroomId: string, setClassroom: (_: Classroom) => void) => {
  try {
    const token = localStorage.getItem("token");

    const res = await axios.get(
      `${config.BASE_URL}/api/classroom/${classroomId}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    setClassroom(res.data);
  } catch (error) {
    console.log(error);
  }
};

export const fetchClassrooms = async (setClassrooms: (_: ClassroomSummary[]) => void) => {
  try {
    const userId = localStorage.getItem("userId");

    const res = await axios.get(
      `${config.BASE_URL}/api/users/${userId}/classrooms`
    );
    setClassrooms(res.data);
  } catch (error) {
    console.log(error);
  }
};

export const fetchUser = async (setUser: (_:User) => void) => {
  try {
    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('userId');

    const res = await axios.get(`${config.BASE_URL}/api/user/${userId}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setUser(res.data.role);

  } catch (error) {
    console.log(error);
  }
}

export const fetchRole = async (setRole: (_:string) => void) => {
  try {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    const res = await axios.get(`${config.BASE_URL}/api/user/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setRole(res.data.role);
  } catch (error) {
    console.log(error);
  }
};

export const editClassroom = async (classroomId: string, body: Partial<ClassroomSummary>, classroom: ClassroomSummary) => {
  const { classrooms, setClassrooms } = useAppContext();
  try {
    const token = localStorage.getItem('token');

    await axios.put(`${config.BASE_URL}/api/classroom/${classroomId}`, body, {
      headers: { Authorization: `Bearer ${token}`}
    });

    // Update classroom context.
    classroom = { ...classroom, ...body };
    setClassrooms([...classrooms]);

  } catch (error) {
    console.log(error);
  }
}

export const leaveClassroom = async (classroomId: string, userId: string) => {
  const { classrooms, setClassrooms } = useAppContext();
  try {
    const token = localStorage.getItem("token");

    await axios.delete(
      `${config.BASE_URL}/api/classrooms/remove_users/${classroomId}`,
      {
        headers: { Authorization: `Bearer ${token}` },
        data: { user_ids: [userId] },
      }
    );

    // Update classroom context.
    setClassrooms(
      classrooms.filter(
        (x: ClassroomSummary) => x.classroom_id !== classroomId
      )
    );
  } catch (error) {
    console.log(error);
  }
}