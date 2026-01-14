import axios from 'axios';

// export const SERVER_URL = 'http://192.168.29.24:3000';
export const SERVER_URL = 'https://anantarabackend.allindianitservices.com';
/* ========= Helper ========= */
function getErrorMessage(
  error: any,
  defaultMsg = 'Something went wrong',
): string {
  return (
    error?.response?.data?.message ||
    error?.response?.data?.data ||
    error?.message ||
    defaultMsg
  );
}

/* ========= API ========= */

export const API = {
  createTicket: async (payload: any) => {
    try {
      const res = await axios.post(`${SERVER_URL}/api/form/create`, payload, {
        headers: { 'Content-Type': 'application/json' },
        method: "POST"
      });
      console.log("res.data", res.data);
      return res.data;
      
    } catch (error: any) {
      const msg = getErrorMessage(error, 'Error while creating ticket');
      throw new Error(msg);
    }
  },

  getAllBookings: async () => {
    try {
      const res = await axios.get(`${SERVER_URL}/api/form/all`);
      return res.data;
    } catch (error: any) {
      const msg = getErrorMessage(error, 'Error while fetching bookings');
      throw new Error(msg);      
    }
  },
};
