const axios = require("axios");

async function auth() {
  try {
    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/auth",
      {
        email: "shaikalmash8@gmail.com",
        name: "Almash Shaik",
        rollNo: "234G1A0504",
        clientID: "90e48dec-685f-4fd4-867d-e6527c6bd35e",
        clientSecret: "ezHAgtWDgNSBJCAK",
        accessCode: "SdkjJG"
      },
      {
        timeout: 30000
      }
    );

    console.log(response.data);
  } catch (err) {
    console.log("Error:", err.code || err.message);
    console.log(err.response?.data);
  }
}

auth();