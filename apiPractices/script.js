
function userLoad(){
   try {
        fetch("https://jsonplaceholder.typicode.com/users/1")
        .then(function(data){
            return data.json();
        })
        .then(function(user){
            document.getElementById("name").textContent=user.name;
            document.getElementById("email").textContent=user.email;
        })
   } catch (error) {
        console.log(error.message);
   }
}

function productLoad(){
   try {
        fetch("https://fakestoreapi.com/products/1")
        .then(function(data){
            return data.json();
        })
        .then(function(user){
            document.getElementById("title").textContent=user.title;
            document.getElementById("price").textContent=user.price;
        })
   } catch (error) {
        console.log(error.message);
   }
}



function loadWeather(){
    const apiKey = "9da7662592f598b02afc68615ba526a4";
    var cityName = document.getElementById("cityName");
    var temp = document.getElementById("temp");
    var disc = document.getElementById("disc");
    var wind = document.getElementById("wind");
    
    try {
        var city = document.getElementById("city").value.trim();
        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`)
        .then(function(response){
           return response.json();
        })
        .then(function(data){
            console.log(data);
            cityName.textContent = city;
            temp.textContent = data.main.temp.toFixed(2) + " C";
            disc.textContent = data.weather[0].description;
            wind.textContent = data.wind.speed.toFixed(2) + " km/h";
        })
    } catch (error) {
        console.log(error.message);
    }
}