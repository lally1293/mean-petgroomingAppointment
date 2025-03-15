<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Pet Grooming Website</title>
<style>
/* Reset some default styles */
body, ul {
    margin: 0;
    padding: 0;
}

/* Header styles */
header {
    background-color: yellow; /* Grey color */
    padding: 20px 0;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo img {
    height: 40px;
}

nav ul {
    list-style: none;
}

nav ul li {
    display: inline;
    margin-left: 20px;
}

nav ul li a {
    text-decoration: none;
    color: #333;
    font-weight: bold;
}

/* Background image styles */
.content {
    background-image: url('https://images.unsplash.com/photo-1525253013412-55c1a69a5738?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D.jpg');
    background-size: cover;
    background-position: center;
    color: #fff;
    padding: 0;
    margin: 0;
    height: 100vh;
}

.background-image {
    background-color:  rgba(128, 128, 128, 0.3);/* Overlay color for better readability */
    text-align: center;
    padding: 100px 0;
}

.background-image h1,
.background-image p {
    color: yellow;
    font-family:cursive;
}

/* Footer styles */
footer {
    background-color: #333;
    color: #fff;
    padding: 20px 0;
    text-align: center;
}

/* Container styles */
.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}

/* User styles */
.user {
    color: black;
    margin-left: 500px;
}

h3{
    font-family: "Times New Roman", serif;
    font-size: 75px;
    font-weight: normal;
    color: #666; /* dark gray */
    text-align: center;
    /* Add more styles as needed */
}

.bg-img{
background-image:url("https://as1.ftcdn.net/v2/jpg/06/59/80/36/1000_F_659803605_mQnQ9Pur0XaqukrMyzl6vQ30FcTGLHtA.webp.jpg");

position:relative
}
* {
  box-sizing: border-box;
}

.column {
  float: left;
  width: 33.33%;
  padding: 5px;
}

/* Clearfix (clear floats) */
.row::after {
  content: "";
  clear: both;
  display: table;
}
@media screen and (max-width: 500px) {
  .column {
    width: 100%;
  }
}
figure {
  border: 1px #cccccc solid;
  padding: 4px;
  margin: auto;
}

figcaption {
  background-color: black;
  color: white;
  font-style: italic;
  padding: 2px;
  text-align: center;
}
.about-section {
   
    font-family:cursive;
    background:grey;
    color: black;
    padding: 50px 25px;
    text-align: center;
}

.about-section h2 {
    font-size: 30px;
    margin-bottom: 20px;
}

.about-section p {
    font-size: 18px;
font-style:cursive'
}
.card-container {
            display: flex; /* Use flexbox for layout */
            justify-content: space-between; /* Space evenly between cards */
            padding: 70px; /* Optional padding */
        }

.card3{
            width: 30%; 
            height: 500px; /* Increase height here */
            background-color: white; /* Background color of card */
            border: 2px solid black; /* Border color and width */
            border-radius: 8px; /* Rounded corners */
            padding: 20px; /* Padding inside the card */
            box-sizing: border-box; /* Include border in width calculation */
        }  

 .btn {
            background-color: #007bff; /* Pink background */
            color: white; /* White text color */
            border: none; /* Remove border */
            padding: 10px 20px; /* Padding */
            border-radius: 5px; /* Rounded corners */
            text-align: center; /* Center text */
            text-decoration: none; /* Remove default underline */
            cursor: pointer; /* Cursor style */
            transition: background-color 0.3s; /* Smooth transition */
        }

        /* Hover effect for button */
        .btn:hover {
            background-color: #0056b3; /* Lighter pink on hover */
        }



</style>
<script src="https://kit.fontawesome.com/886949baed.js" crossorigin="anonymous"></script>

</head>
<body>

<header>
    <div class="container">
        <div class="logo">
            <img src="https://cdn.pixabay.com/photo/2016/03/31/20/41/cat-1295971_1280.png" alt="Pet Grooming Logo">
        </div>
        <nav>
            <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="petdetails.jsp">book Appointment</a></li>
                <li><a href="abhi.jsp">my appointments</a></li>
                <li><a href="login.html">logout</a></li>
                
                <div class="user" id="user-btn"><i class="fa fa-user"></i><%
               String name=(String)session.getAttribute("individual");
               out.println(name);
%>
</div>
            </ul>
        </nav>
    </div>
</header>
<div class="content">
<div class="background-image">
    <!-- You can place your background image content here -->
    <h1>Welcome to FURRY FRIENDS</h1>
    <p>Providing professional grooming services for your beloved pets.</p>
</div>
</div>

<center><h3> Your pet deserves <br>
           to be pampered!</h3></center>
<section id="services">
<center><h1 style="font-size:80px">our services</h1></center>



<pre>       
  <video width="1200" height="600" autoplay controls>
  <source src="https://videos.pexels.com/video-files/6132706/6132706-sd_640_360_25fps.mp4" type="video/mp4">
  Your browser does not support the video tag.
<h1> furry friends</h1>
</video>
</pre>
<div class="row">
<div class="column">
    <img border-radius=80% src="https://images.pexels.com/photos/6131149/pexels-photo-6131149.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Snow" style="width:100%">
<figcaption>baths</figcaption>
  </div>
  <div class="column">
    <img src="https://images.pexels.com/photos/6131163/pexels-photo-6131163.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Forest" style="width:100%">
<figcaption>hair cuts</figcaption>
  </div>
  <div class="column">
    <img src="https://images.pexels.com/photos/6131568/pexels-photo-6131568.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Mountains" style="width:100%">
<figcaption>nail trimming</figcaption>
  </div>
</div>
<pre>

</pre>

<center><h1 style="font-family:cursive"> <b>Dog grooming Packages </b></h1></center>
<div class="card-container" id="services">

       <div class="card3">
            <h2>Spa Bath        Rs.999/-</h2>
            <h4>* Bath with Shampoo & <br>Conditioner</h4>
            <h4>*Blow Dry</h4>
             <h4>*Nail Clipping</h4>
            <h4>*Ear Cleaning</h4>
             <h4>*Eyes Cleaning</h4>
             <h4>*Paw Massage</h4>
              <h4>*Combing</h4>
              <h4>*Brushing</h4>
            <a href="file:///D:/22761A4255/regform.html"><button class="btn">Book Now</button></a>
        </div>
        <div class="card3">
            <h2>Bath+Basic Grooming    Rs.1499/-</h2>
            <h4> *Mini haircut</h4>
    <h4>*Sanitary Trim</h4>
    <h4>*Face Trim</h4>
    <h4>*Hair Styling</h4>
    
    <h4>*Bubble bath</h4>
    <h4>*Dry body massage</h4>
   
    <h4>*Foam bath(for puppies)</h4>
     <a href="file:///D:/22761A4255/regform.html"><button class="btn">Book Now</button></a>

        </div>
        <div class="card3">
            <h2>Full Service   Rs.1999/-</h2>
            <h4>Mobile Grooming</h1>
     
    <h4>*conditioner</h4>
    <h4>*Blow dry</h4>
    <h4>*Hand Dry</h4>
    <h4>*Sanitary trim</h4>
    <h4>*nail/face trim</h4>
    <h4>*Bubble bath</h4>
     <h4>*Paw Moisturing</h4>
<a href="petdetails.jsp"><button class="btn">Book Now</button></a>

        </div>
    </div>
</section>

<section class="about-section" id="about">
        <div class="container">
           <h2 style="font-size:50px"> About Us</h2>

        <p>Welcome to Furry Friends, your trusted partner </br>in pet grooming and care. At Furry Friends, we understand the special </br>bond between you and your beloved pets. Our mission is to provide professional grooming services to keep your furry companions healthy, happy, and looking their best.</p>
        <p>With years of experience and a team of passionate <br>pet lovers, we strive to create a comfortable and stress-free </br>environment for both you and your pets. Our dedicated groomers are trained to handle pets of all breeds and sizes with care and patience, ensuring a positive grooming experience every time.</p>
                <p>Thank you for choosing Furry Friends for all your pet grooming needs. We look forward to welcoming you and your furry friend to our salon!</p>
    </div>
</section>



<script src="script.js"></script>
</body>
</html>
