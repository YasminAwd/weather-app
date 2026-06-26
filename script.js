const apiKey = "60a955b0169d4594abf230030241112";


async function getWeather(){

let city = document.getElementById("city").value;

let loading = document.getElementById("loading");

loading.style.display = "block";


let url =
`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`;


let response = await fetch(url);

let data = await response.json();


loading.style.display = "none";


if(data.error){

alert(data.error.message);
return;

}


document.getElementById("name").innerHTML =
data.location.name;


document.getElementById("temp").innerHTML =
data.current.temp_c + " °C";


document.getElementById("condition").innerHTML =
data.current.condition.text;


document.getElementById("humidity").innerHTML =
data.current.humidity + "%";


document.getElementById("wind").innerHTML =
data.current.wind_kph + " km/h";

}
document.getElementById("icon").src =
data.current.condition.icon;
if(data.current.condition.text.includes("Sunny")){
 document.body.style.background =
 "linear-gradient(135deg,#f6d365,#fda085)";
}