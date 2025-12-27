import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../Utils/AuthContext";
import LeaveApplication from "../Sections/LeaveApplication";
import LeaveRecond from "../Sections/LeaveRecond";
import LeaveCalender from "../Sections/LeaveCalender";
import { useNotifications } from "../Notifications/NotificationContext";

const LMS = () => {
  const { user } = useAuth();
  // console.log({ user });
  const { addNotification } = useNotifications();
  const [formData, setFormData] = useState({
    empId: user.empId,
    leaveType: "",
    startDate: "",
    endDate: "",
    reason: "",
    daysCount: 0,
  });
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchLeaves = async () => {
    try {
      const res = await axios.get(
        `https://api.nexthirerecruitment.co.uk/ESSController/getLeaveByEmpId/${user.empId}`
      );
      setLeaves(res.data || []);
    } catch (err) {
      console.error("Failed to fetch leaves:", err);
    }
  };

  useEffect(() => {
    const { startDate, endDate } = formData;

    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);

      const diffInMs = end - start;
      const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24)) + 1;

      setFormData((prev) => ({
        ...prev,
        daysCount: diffInDays > 0 ? diffInDays : 0,
      }));
    }
  }, [formData.startDate, formData.endDate]);

  useEffect(() => {
    fetchLeaves();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "daysCount" ? parseInt(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(
        "https://api.nexthirerecruitment.co.uk/ESSController/addLeave",
        formData
      );
      setFormData({
        ...formData,
        startDate: "",
        endDate: "",
        reason: "",
        daysCount: 0,
      });
      fetchLeaves();
      alert("Leave applied successfully!");

      // ✅ Trigger notification after leave is successfully applied
      await addNotification({
        userId: user.empId,
        category: "Leave",
        empId: user.reportingManager,
        message: `${user.empId} Requested Leave for ${formData.daysCount} day(s).`,
      });
    } catch (err) {
      alert("Error applying leave.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto flex flex-col gap-8">
      <div className="flex md:flex-row flex-col">
        {/* Leave Application Form */}
        <LeaveApplication
          handleSubmit={handleSubmit}
          formData={formData}
          handleChange={handleChange}
          loading={loading}
        />

        <LeaveCalender />
      </div>
      <LeaveRecond leaves={leaves} />
      {/* Leave Records Table */}
    </div>
  );
};

export default LMS;
