const axios = require("axios");

async function register() {
try{
    const response= await axios.post(

    "http://4.224.186.213/evaluation-service/register",
    {
        email:"shaikalmash8@gmail.com",
        name:"Almash Shaik",
        mobileNo:"8121098035",
        githubUsername:"https://github.com/almash-shaik",
        rollNo:"234G1A0504",
        accessCode:"SdkjJG"
    }
);
 console.log(response.data);
} catch(err){
    console.log(err.response?.data || err.message);
}
}
register();