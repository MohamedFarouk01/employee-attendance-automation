type Attendance = {
  name: string;
  checkIn: string | null;
  checkOut: string | null;
};

const records: Attendance[] = [
  {
    name: "Employee A",
    checkIn: "09:00",
    checkOut: "17:00"
  },
  {
    name: "Employee B",
    checkIn: "09:15",
    checkOut: null
  },
  {
    name: "Employee C",
    checkIn: null,
    checkOut: "17:30"
  }
];

for (const record of records) {
  let status = "Complete";

  if (!record.checkIn) {
    status = "Missing Check-in";
  } else if (!record.checkOut) {
    status = "Missing Check-out";
  }

  console.log(`${record.name}: ${status}`);
}