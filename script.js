// Työpaja 8: XML:n parsiminen

function getWeatherXML(city) {
    
    var xmlhttp = new XMLHttpRequest();
    
    
    var apiKey = "ff64c247a136f706923d1ee0d55d71e2";
    var url = "https://api.openweathermap.org/data/2.5/weather?q=" + city + "&units=metric&mode=xml&APPID=" + apiKey;

    xmlhttp.onreadystatechange = function() {
        
        if (this.readyState == 4 && this.status == 200) {
            
            
            var xmlDoc = this.responseXML;
            
            
            
            var kaupunki = xmlDoc.getElementsByTagName("city")[0].getAttribute("name");
            var lampotila = xmlDoc.getElementsByTagName("temperature")[0].getAttribute("value");
            var kosteus = xmlDoc.getElementsByTagName("humidity")[0].getAttribute("value");
            var pilvet = xmlDoc.getElementsByTagName("clouds")[0].getAttribute("name");

            
            var html = "<h3>Sää XML: " + kaupunki + "</h3>";
            html += "<ul>";
            html += "<li>Lämpötila: " + lampotila + " °C</li>";
            html += "<li>Kosteus: " + kosteus + " %</li>";
            html += "<li>Pilvisyys: " + pilvet + "</li>";
            html += "</ul>";

            
            console.log(this.responseText);

           
            document.getElementById("weatherdata").innerHTML = html;
        } else if (this.readyState == 4) {
            document.getElementById("weatherdata").innerHTML = "Säätietojen haku epäonnistui.";
        }
    };

    xmlhttp.open("GET", url, true);
    xmlhttp.send();
}


function searchWeather() {
    var cityValue = document.getElementById("citysearch").value;
    if (cityValue != "") {
        getWeatherXML(cityValue);
    } else {
        alert("Syötä kaupungin nimi!");
    }
}