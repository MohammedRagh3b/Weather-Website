// Today

var cityName=document.getElementById('cityName')
var cityDegree=document.getElementById('cityDegree')
var imagIcon=document.getElementById('imagIcon')
var todayText=document.getElementById('todayText')
var humidity=document.getElementById('humidity')
var wind=document.getElementById('wind')
var windDicrtion=document.getElementById('windDicrtion')
var todayName=document.getElementById('todayName')
var todayNumber=document.getElementById('todayNumber')
var todayManth=document.getElementById('todayManth')

//next day data
var nextDay=document.getElementsByClassName('next-day-name')
var nextMaxTemp=document.getElementsByClassName('next-max-temp')
var nextMinTemp=document.getElementsByClassName('next-min-temp')
var nextConditionImg=document.getElementsByClassName('next-condition-img')
var nextConditionText=document.getElementsByClassName('next-condition-text')

// search

    var searchInput=document.getElementById('searchInput')
    var searchBtn=document.getElementById('searchBtn')


async function getWeatherData(cityName){
    // var weatherResponse= await fetch('https://api.weatherapi.com/v1/search.json?key=a4df1587fb1740ac86431136251111&q=lond')
        var weatherResponse = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=a4df1587fb1740ac86431136251111&q=${cityName}&days=3`);


    var weatherData=await weatherResponse.json()
    // console.log(weatherData);
    return weatherData;
}


//display today data

function displayToday(data){

    var todayDate=new Date()
    todayName.innerHTML=todayDate.toLocaleDateString('en-US',{ weekday : 'long'})
    todayNumber.innerHTML=todayDate.getDate()
    todayManth.innerHTML=todayDate.toLocaleDateString('en-US',{ month : 'long'})

    cityName.innerHTML= data.location.name
    cityDegree.innerHTML=data.current.temp_c + " &deg;C"
    imagIcon.setAttribute('src','https:'+ data.current.condition.icon)
    todayText.innerHTML=data.current.condition.text
    humidity.innerHTML=data.current.humidity+'%'
    wind.innerHTML=data.current.wind_kph+'Km/h'
    windDicrtion.innerHTML=data.current.wind_dir
    


}

// display Next day

function displayNextDays(data){
   var forcastData=data.forecast.forecastday
   for(var i=0;i<2;i++){

    var nexDate= new Date(forcastData[i+1].date)
    nextDay[i].innerHTML=nexDate.toLocaleDateString('en-US',{weekday : 'long'})

    nextMaxTemp[i].innerHTML=forcastData[i+1].day.maxtemp_c + " &deg;C"
    nextMinTemp[i].innerHTML=forcastData[i+1].day.mintemp_c + " &deg;C"
    nextConditionImg[i].setAttribute('src','https:'+forcastData[i+1].day.condition.icon)
    nextConditionText[i].innerHTML=forcastData[i+1].day.condition.text

   }
   

}




//start App
async function startApp(city='cairo'){
    var weatherData= await getWeatherData(city)
    // console.log(weatherData)
    if(!weatherData.error){
    displayToday(weatherData)
    displayNextDays(weatherData)
    }
    
}
startApp();


//search

searchInput.addEventListener('input', function(){
    startApp(searchInput.value)
    
})

searchBtn.addEventListener('click', function(){
    searchInput.value=null;
})