// lib/mapper.ts

export const mapStatusColor = (status: string) => {
  switch (status) {
    case "RENCANA":
      return "bg-gray-300";
    case "OPERASI":
      return "bg-blue-300";
    case "RECOVERY":
      return "bg-yellow-300";
    case "SELESAI":
      return "bg-green-300";
    default:
      return "bg-gray-200";
  }
};
