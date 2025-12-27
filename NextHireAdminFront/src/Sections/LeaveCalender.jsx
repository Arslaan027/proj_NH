import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
} from "@heroui/react";

const holidays = [
  { date: "26/01/2025", name: "Republic Day" },
  { date: "14-15/03/2025", name: "Holi" },
  { date: "28/03/2025", name: "Jumu'ah-tul-wida" },
  { date: "31/03/2025", name: "Eid-ul-Fitr" },
  { date: "01/04/2025", name: "Eid-ul-Fitr" },
  { date: "07/06/2025", name: "Eid-ul-Adha" },
  { date: "08/06/2025", name: "Eid-ul-Adha" },
  { date: "27/06/2025", name: "Muharram" },
  { date: "15/08/2025", name: "Independence Day" },
  { date: "16/08/2025", name: "Janmashtami" },
  { date: "05/09/2025", name: "Eid-e-Milad-un-Nabi" },
  { date: "02/10/2025", name: "Gandhi Jayanti, Dussehra" },
  { date: "18-19/10/2025", name: "Diwali" },
  { date: "27/11/2025", name: "Guru Nanak Jayanti" },
  { date: "25/12/2025", name: "Christmas" },
];

const formatHolidayDate = (dateStr) => {
  const [day, month, year] = dateStr.split("/");
  const date = new Date(`${year}-${month}-${day}`);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export default function LeaveCalender() {
  return (
    <div className="w-full md:max-w-sm mx-auto p-4 bg-white rounded-xl shadow-md mt-5">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
        Holiday List
      </h2>
      <Table
        aria-label="Holiday List Table"
        style={{
          maxHeight: "300px",
          overflowY: "auto",
          display: "block",
        }}
      >
        <TableHeader>
          <TableColumn>Date</TableColumn>
          <TableColumn>Holiday</TableColumn>
        </TableHeader>
        <TableBody>
          {holidays.map((holiday, index) => (
            <TableRow key={index}>
              <TableCell>{holiday.date}</TableCell>
              <TableCell>{holiday.name}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
