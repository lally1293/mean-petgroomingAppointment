
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title> Enter Pet Details</title>
<style>
    body {
        font-family: Arial, sans-serif;
        margin: 0;
        padding: 0;
        background-image: url("https://img.freepik.com/premium-vector/colorful-paw-pattern-seamless-vector-repeat_654662-2649.jpg?w=740");
    }

    .container1{
        max-width: 600px;
        margin: 20px auto;
        background-color: #fff;
        padding: 20px;
        border-radius: 8px;
        box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    }

    label {
        font-weight: bold;
    }

    input[type="text"] {
        width: 100%;
        padding: 10px;
        margin-top: 5px;
        margin-bottom: 15px;
        border: 1px solid #ccc;
        border-radius: 5px;
        box-sizing: border-box;
    }

    button {
        padding: 10px 20px;
        background-color: #4CAF50;
        color: white;
        border: none;
        border-radius: 5px;
        cursor: pointer;
    }

    button:hover {
        background-color: #45a049;
    }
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
.user {
    color: black;
    margin-left: 500px;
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
                <li><a href="nhome.jsp">Home</a></li>
                <li><a href="nhome.jsp">Services</a></li>
                <li><a href="nhome.jsp">About</a></li>
                <li><a href="petdetails.jsp">book Appointment</a></li>
                <li><a href="abhi.jsp">my appointments</a></li>
                <div class="user" id="user-btn"><i class="fa fa-user"></i><%
       String name=(String)session.getAttribute("individual");
       out.println(name);
%>
</div>
            </ul>
        </nav>
    </div>
</header>

<div class="container1">
    <h2>Pet Details</h2>
    <form action="pet.jsp" method="post" >
        <div>
            <label for="breed">Breed of your pet?</label>
            <input type="text" name="breed" placeholder="Enter Pet Breed">
            <input type="hidden" name="user" value="<%=name%>">

        </div>
        <div>
            <label for="Gender">Gender of your pet?(male/female)</label>
            <input type="text"  name="Gender" placeholder="Enter Gender">
        </div>
        <div>
            <label for="height">Size of your Pet?(big/small/normal)</label>
            <input type="text" name="height" placeholder="Enter Pet Size">
        </div>
        <div>
            <label for="aggressive">How aggressive is your Pet?(low/high/medium)</label>
            <input type="text" name="aggressive" placeholder="Enter Pet Aggressiveness">
        </div>
        <div>
            <label for="age">How old is your pet?</label>
            <input type="text"  name="age" placeholder="Enter Pet Age">
        </div>
        <button type="submit">Submit</button>
    </form>
</div>

</body>
</html>