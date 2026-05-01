export const mapPatientToPayload = (data: any) => {
  return {
    ...data,
    nama: data.nama.trim(),
  };
};
