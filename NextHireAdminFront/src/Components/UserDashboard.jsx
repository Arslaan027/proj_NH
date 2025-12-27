import React, { useEffect, useState } from "react";
import {
  UserCheck,
  Clock,
  CalendarDays,
  XCircle,
  BadgeCheck,
  Scale,
} from "lucide-react";
import UserDetailDashboard from "../Sections/UserDetailDashboard";
import UserDashRightSectionDetails from "../Sections/UserDashRightSectionDetails";
import UserDashboardPunchInTable from "../Sections/UserDashboardPunchInTable";
import { useAuth } from "../Utils/AuthContext";
import { fetchPunchDataWithCounters } from "../Utils/fetchPunchDataWithCounters";

const UserDashboard = () => {
  const { user } = useAuth();
  const [employeeDate, setEmployeeData] = useState();
  const [counter, setCounter] = useState();
  const [monthlyLeaveData, setMonthlyLeaveData] = useState([]);
  const [totalApprovedLeaveDays, setTotalApprovedLeaveDays] = useState(0);

  useEffect(() => {
    const fetchMonthlyLeaveData = async () => {
      if (!employeeDate?.empId) return;

      const now = new Date();
      const month = String(now.getMonth() + 1).padStart(2, "0"); // 01 to 12
      const year = String(now.getFullYear()).slice(2); // "25" from 2025
      const monthYear = `${month}${year}`;

      try {
        const res = await fetch(
          `https://api.nexthirerecruitment.co.uk/ESSController/getLeaveByEmpIdwithmonth/${user.empId}?monthyear=${monthYear}`
        );
        const data = await res.json();
        setMonthlyLeaveData(data);

        // Calculate total approved leave days
        const totalLeaveDays = data.leaves?.reduce((sum, leave) => {
          if (leave.status === "approved") {
            return sum + (leave.daysCount || 0);
          }
          return sum;
        }, 0);
        setTotalApprovedLeaveDays(totalLeaveDays || 0);
      } catch (error) {
        console.error("Error fetching monthly leave data:", error);
      }
    };

    fetchMonthlyLeaveData();
  }, [employeeDate]);

  const loadData = async () => {
    const today = new Date();
    const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    const { counters, error } = await fetchPunchDataWithCounters(
      employeeDate.empId,
      firstDayOfMonth,
      today
    );

    if (error) {
      console.error("Error:", error);
    } else {
      setCounter(counters);
    }
  };

  useEffect(() => {
    const fetchEmployeeDetails = async () => {
      try {
        const res = await fetch(
          `https://api.nexthirerecruitment.co.uk/ESSController/employees/${user.empId}`
        );
        const data = await res.json();
        setEmployeeData(data);
      } catch (error) {
        console.error("Error fetching employee data:", error);
      }
    };

    fetchEmployeeDetails();
  }, []);

  const statCards = [
    {
      label: "Ontime Days",
      value: counter?.onTimeDays ?? 0,
      icon: <BadgeCheck size={20} />,
    },
    {
      label: "Absent Days",
      value: counter?.absent ?? 0,
      icon: <XCircle size={20} />,
    },
    {
      label: "Late Days Count",
      value: counter?.lateDays ?? 0,
      icon: <Clock size={20} />,
    },
    {
      label: "Current Month's Leave",
      value: totalApprovedLeaveDays,
      icon: <CalendarDays size={20} />,
    },
    {
      label: "Total Leave Balance",
      value: employeeDate?.leaveCount ?? 0,
      icon: <Scale size={20} />,
    },
    {
      label: "Total Days",
      value: counter?.totalDays ?? 0,
      icon: <UserCheck size={20} />,
    },
  ];

  useEffect(() => {
    if (employeeDate?.empId) {
      loadData();
    }
  }, [employeeDate]);

  const formatToYMD = (date) => date.toISOString().slice(0, 10);

  const today = new Date();
  const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

  return (
    <div className="mt-5 min-h-screen">
      {/*==> Top Section Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/*==> Left Panel: Profile Picture, Name, Stat Cards */}
        <UserDetailDashboard
          statCards={statCards}
          employeeDate={employeeDate}
        />

        {/*==> Right Panel: Employee Info List */}
        <UserDashRightSectionDetails employeeDate={employeeDate} />
      </div>

      {/*==> Punch-in Records Table */}
      {employeeDate?.empId && (
        <UserDashboardPunchInTable
          empId={employeeDate.empId}
          fromDate={formatToYMD(firstDayOfMonth)}
          toDate={formatToYMD(today)}
        />
      )}
    </div>
  );
};

export default UserDashboard;
