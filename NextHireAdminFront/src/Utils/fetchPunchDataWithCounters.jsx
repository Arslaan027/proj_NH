export const fetchPunchDataWithCounters = async (empCode, fromDate, toDate) => {
  const formatDate = (date) => {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const holidayStrings = [
    "26/01/2025",
    "14/03/2025",
    "15/03/2025",
    "28/03/2025",
    "31/03/2025",
    "07/06/2025",
    "08/06/2025",
    "27/06/2025",
    "15/08/2025",
    "16/08/2025",
    "05/09/2025",
    "02/10/2025",
    "18/10/2025",
    "19/10/2025",
    "27/11/2025",
    "25/12/2025",
    "28/04/2025",
  ];

  const isHoliday = (dateString) => holidayStrings.includes(dateString);

  try {
    const username = "enggenv:HR Dept:hr@enggenv1:true";
    const encodedAuth = btoa(username);

    const response = await fetch(
      `https://api.etimeoffice.com/api/DownloadInOutPunchData?Empcode=${empCode}&FromDate=${formatDate(
        fromDate
      )}&ToDate=${formatDate(toDate)}`,
      {
        headers: { Authorization: `Basic ${encodedAuth}` },
      }
    );

    const data = await response.json();

    if (data.Error) {
      throw new Error(data.Msg || "Error fetching punch data");
    }

    // Filter out holidays and Sundays
    const filteredData = data.InOutPunchData.filter((record) => {
      const [dd, mm, yyyy] = record.DateString.split("/");
      const date = new Date(`${yyyy}-${mm}-${dd}`);
      return date.getDay() !== 0 && !isHoliday(record.DateString);
    });

    // Sort by date
    const sortedData = filteredData.sort((a, b) => {
      const dateA = new Date(a.DateString.split("-").reverse().join("-"));
      const dateB = new Date(b.DateString.split("-").reverse().join("-"));
      return dateA - dateB;
    });

    // Calculate counters
    let present = 0,
      absent = 0,
      halfLeave = 0,
      lateDays = 0,
      onTimeDays = 0;
    let totalDaysSet = new Set();

    sortedData.forEach((record) => {
      const date = record.DateString.split("-").reverse().join("-");
      totalDaysSet.add(date);

      if (record.Status === "P") present++;
      if (record.Status === "A") absent++;
      if (record.Status === "HL") halfLeave++;

      if (record.INTime && record.INTime !== "--:--") {
        const [hour, minute] = record.INTime.split(":").map(Number);
        const totalMinutes = hour * 60 + minute;
        if (totalMinutes <= 585) onTimeDays++;
        else lateDays++;
      }
    });

    const counters = {
      present,
      absent,
      halfLeave,
      lateDays,
      onTimeDays,
      totalDays: totalDaysSet.size,
    };

    return { punchData: sortedData, counters };
  } catch (error) {
    return { error: error.message };
  }
};
