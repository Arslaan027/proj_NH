import React, { useEffect, useState } from "react";
import FrequentPoster from "../Sections/DashboardComponents/FrequentPoster";
import TotalJob from "../Sections/DashboardComponents/TotalJob";
import ActiveJobs from "../Sections/DashboardComponents/ActiveJobs";
import PendingJobs from "../Sections/DashboardComponents/PendingJobs";
import CurrentTime from "../Sections/DashboardComponents/CurrentTime";
import BlacklistedCompanies from "../Sections/DashboardComponents/BlacklistedCompanies";
import RosePieChart from "../Sections/DashboardComponents/RosePieChart";
import MonthlyJobPosting from "../Sections/DashboardComponents/MonthlyJobPosting";
import PendingApprovalJob from "../Sections/DashboardComponents/PendingApprovalJob";
import {
  fetchTotalJobs,
  fetchBlackListedCompany,
  fetchActiveJobs,
  fetchPendingJobs,
  fetchMonthlyFrequencyJobs,
  fetchDailyFrequencyJobs,
  fetchSummary,
  fetchPendingJobList,
  fetchActiveJobList,
} from "../Sections/DashboardComponents/AdminDashboardAPIs";

const Dashboard = () => {
  const [totalEmployees, setTotalEmployees] = useState(0);
  const [departmentCounts, setDepartmentCounts] = useState({});
  const [hiringData, setHiringData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lateEmployees, setLateEmployees] = useState([]);
  const [totalJobs, setTotalJobs] = useState(0);
  const [blacklistedCompanies, setBlacklistedCompanies] = useState(0);
  const [activeJobs, setActiveJobs] = useState(0);
  const [pendingJobs, setPendingJobs] = useState(0);
  const [monthlyJobFrequency, setMonthlyJobFrequency] = useState([]);
  const [dailyJobFrequency, setDailyJobFrequency] = useState([]);
  const [frequentPoster, setFrequentPoster] = useState([]);
  const [summary, setSummary] = useState([]);
  const [pendingJobList, setPendingJobList] = useState([]);
  const [activeJobList, setActiveJobList] = useState([]);

  useEffect(() => {
    const loadJobStats = async () => {
      try {
        const [
          total,
          blacklisted,
          active,
          pending,
          monthly,
          daily,
          summ,
          pendingJobs,
          activeJobs,
        ] = await Promise.all([
          fetchTotalJobs(),
          fetchBlackListedCompany(),
          fetchActiveJobs(),
          fetchPendingJobs(),
          fetchMonthlyFrequencyJobs(),
          fetchDailyFrequencyJobs(),
          fetchSummary(),
          fetchPendingJobList(),
          fetchActiveJobList(),
        ]);

        setTotalJobs(total.totalJobs);
        setBlacklistedCompanies(blacklisted.totalBlacklisted);
        setActiveJobs(active.totalActive);
        setPendingJobs(pending.totalPending);
        setMonthlyJobFrequency(monthly);
        setDailyJobFrequency(daily);
        setSummary(summ);
        setPendingJobList(pendingJobs);
        setActiveJobList(activeJobs);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching job dashboard data:", err);
        setLoading(false);
      }
    };

    loadJobStats();
  }, []);

  return (
    <>
      {/* Mobile Layout */}
      <div className="lg:hidden flex flex-col gap-4 py-6">
        {/* Row 1 */}
        <div className="flex flex-wrap gap-2">
          <div className="flex-1 min-w-[48%] rounded-2xl overflow-hidden border">
            <TotalJob totalJobs={totalJobs} />
          </div>
          <div className="flex-1 min-w-[48%] rounded-2xl overflow-hidden border">
            <FrequentPoster frequentPoster={frequentPoster} loading={loading} />
          </div>
        </div>

        {/* Row 2 */}
        <div className="flex flex-wrap gap-2">
          <div className="flex-1 min-w-[48%] rounded-2xl overflow-hidden border">
            <CurrentTime />
          </div>
          <div className="flex-1 min-w-[48%] rounded-2xl overflow-hidden border">
            <BlacklistedCompanies blacklistedCompanies={blacklistedCompanies} />
          </div>
        </div>

        {/* Row 3 */}
        <div className="flex flex-wrap gap-2">
          <div className="flex-1 min-w-[48%] rounded-2xl overflow-hidden border">
            <ActiveJobs activeJobs={activeJobs} activeJobList={activeJobList} />
          </div>
          <div className="flex-1 min-w-[48%] rounded-2xl overflow-hidden border">
            <PendingJobs
              pendingJobs={pendingJobs}
              pendingJobList={pendingJobList}
            />
          </div>
        </div>

        {/* Rose Pie Chart */}
        <div className="rounded-2xl overflow-hidden border h-[350px]">
          <h2 className="text-lg text-gray-800/70 font-roboto mt-3 ml-5">
            Job Status
          </h2>
          <RosePieChart summary={summary} />
        </div>

        {/* Upcoming Events */}
        <div className="rounded-2xl overflow-hidden border">
          <h2 className="text-lg text-gray-800/70 font-roboto mt-3 ml-5">
            Pending Approval
          </h2>
          <PendingApprovalJob pendingJobList={pendingJobList} />
        </div>

        {/* Monthly Hiring */}
        <div className="relative rounded-2xl overflow-hidden border">
          <h2 className="absolute top-3 left-4 text-gray-800/70 text-lg font-roboto z-10">
            Job Posting (/month)
          </h2>
          <MonthlyJobPosting monthlyJobFrequency={monthlyJobFrequency} />
        </div>
      </div>

      {/* Desktop Layout */}
      <div className="hidden lg:grid grid-cols-6 grid-rows-5 gap-3 h-auto mt-5">
        <div className="border-1 rounded-2xl overflow-hidden">
          <TotalJob totalJobs={totalJobs} />
        </div>
        <div className="border-1 col-start-1 row-start-2 rounded-2xl overflow-hidden">
          <FrequentPoster frequentPoster={frequentPoster} />
        </div>
        <div className="border-1 col-start-2 row-start-1 rounded-2xl overflow-hidden">
          <CurrentTime />
        </div>
        <div className="border-1 col-start-2 row-start-2 rounded-2xl overflow-hidden">
          <BlacklistedCompanies blacklistedCompanies={blacklistedCompanies} />
        </div>
        <div className="border-1 col-start-1 row-start-3 rounded-2xl overflow-hidden">
          <ActiveJobs activeJobs={activeJobs} activeJobList={activeJobList} />
        </div>
        <div className="border-1 col-start-2 row-start-3 rounded-2xl overflow-hidden">
          <PendingJobs
            pendingJobs={pendingJobs}
            pendingJobList={pendingJobList}
          />
        </div>
        <div className="border-1  col-start-3 row-start-1 col-span-2 row-span-3 rounded-2xl">
          <h2 className="text-lg  text-gray-800/70 font-roboto mt-3 ml-5">
            Job Status
          </h2>
          <RosePieChart summary={summary} />
        </div>
        <div className="border-1 col-start-5 row-start-1 col-span-2 row-span-3 rounded-2xl  overflow-hidden">
          <h2 className="text-lg  text-gray-800/70 font-roboto mt-3 ml-5">
            Pending Approval
          </h2>
          <PendingApprovalJob pendingJobList={pendingJobList} />
        </div>
        <div className="relative border row-start-4 col-span-6 row-span-2 rounded-2xl">
          <h2 className="absolute top-3 left-4 text-gray-800/70 text-lg font-roboto z-10">
            Job Posting (/month)
          </h2>
          <MonthlyJobPosting monthlyJobFrequency={monthlyJobFrequency} />
        </div>
      </div>
    </>
  );
};

export default Dashboard;
