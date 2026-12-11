<h1>CLOUDCOVER</h1>

<p>
In this repository i have made a small weather assistant where it will provide tot the user 
with some information about the weather for a location, a 7-day Forecast and some instructions in case there are 
extreme conditions in that location.
</p>


<h2>Images:<h2>
 
 <h3>DayTime:</h3>
 
  <img width="811" height="566" alt="image" src="https://github.com/user-attachments/assets/c68ebc54-ac29-442a-86fa-a3d877fef97a" />




 <img width="1164" height="808" alt="image" src="https://github.com/user-attachments/assets/0835860a-cd09-4593-8cf0-ebaaf3d63071" />




 <h3>NightTime:<h3>
  
<img width="979" height="622" alt="image" src="https://github.com/user-attachments/assets/52e5e43c-0598-4c01-9614-10ffc8d06abf" />



 
 <img width="960" height="698" alt="image" src="https://github.com/user-attachments/assets/00e409ce-19dd-4154-a1b5-7ace4aeeb977" />



<h2>Analysis:</h2>
<h3>Welcome Page</h3>
   <p>
    In this page there is an animated object made with css and an input element where the user will enter the city he wants to see the forecast.
   </p>
   <ul>
     <li>The animated objects are the sun and the moon and both objects change depending the time along with the background them. (from 6PM to 9AM for the sun and from 9AM to 6PM for the moon)</li>
     <li>The input will take from the user the name of the city in order for the app to fetch and display the weather data for the city. If the user enters the name wrongly it will display the expected message</li>
   </ul>

<h3>Information Page</h3>
  <p>
   In this page there will be some data which i fetch those data using Open-Meteo API also it provides a 7-day forecast of that city
  </p>
  <ul>
   <li>In the weather overview, the temperature, the name of the city entered by the user, and the sun or moon icons are displayed.</li>
   <li>The search bar is used in order for the user to put a different city at the information page</li>
   <li>Under the weather overview, there are two sections. One of them is an instruction section that provides guidance on what to do in case of extreme weather conditions.</li>
   <li>Under the instruction section there is a section with some additional indformation like the chance of rain, the uv index, the temperature feel, the dew point and the humididty</li>
   <li>Aside all of the other elements there is the 7-day forecast where it displays the statues of the weather for the next days and also the maximum and minimum temperature each day </li>
   <li>Under the 7-day forecast there is the phase of the moon and sun during day or night this was made with canvas and it updates every second so the phase is accurate with the time</li>
  </ul>
