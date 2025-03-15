const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');
const bcrypt = require('bcrypt');
const session = require('express-session');
const MongoStore = require('connect-mongo');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json()); // To handle JSON data in availability check requests
app.use(express.static('public'));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views')); 


// MongoDB connection
mongoose.connect('mongodb://localhost:27017/lally')
    .then(() => console.log("Connected to MongoDB"))
    .catch((error) => console.error("MongoDB connection failed:", error));

// Configure sessions to use MongoDB
app.use(session({
    secret: 'yourSecretKey',
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: 'mongodb://localhost:27017/lally'
    }),
    cookie: { maxAge: 1000 * 60 * 60 * 24 } // 1 day
}));

// Define User Schema with password hashing
const userSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String
});

userSchema.pre('save', async function (next) {
    if (this.isModified('password')) {
        this.password = await bcrypt.hash(this.password, 10);
    }
    next();
});

const User = mongoose.model('User', userSchema);



app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'landing.html'));
});
app.get('/adminlogin', (req, res) => {
    res.sendFile(path.join(__dirname, 'adminlogin.html'));
});


// Serve register.html
app.get('/register', (req, res) => {
    res.sendFile(path.join(__dirname, 'register.html'));
});

// Serve login.html
app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'register.html'));
});

// Serve login.html
app.get('/order', (req, res) => {
    res.sendFile(path.join(__dirname, 'order.html'));
});

app.get('/nhome', (req, res) => {
    if (req.session.username) {
        res.sendFile(path.join(__dirname, 'nhome.html'));
    } else {
        res.redirect('/login'); // Redirect to login if session does not exist
    }
});

app.get('/api/session', (req, res) => {
    if (req.session.username) {
        res.json({ user: req.session.username });
    } else {
        res.json({ user: null });
    }
});

app.get('/petdetails', (req, res) => {
    res.sendFile(path.join(__dirname, 'petdetails.html'));
});

app.get('/packageselect', (req, res) => {
    res.sendFile(path.join(__dirname, 'packageselect.html'));
});

app.get('/checkavailability', (req, res) => {
    res.sendFile(path.join(__dirname, 'checkavailability.html'));
});
app.get('/order', (req, res) => {
    res.sendFile(path.join(__dirname, 'order.html'));
});

// Handle registration form submission
app.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const newUser = new User({ name, email, password });
        await newUser.save();
        console.log(`User registered: ${newUser}`);
        res.redirect("/login"); // Redirect to login after successful registration
    } catch (error) {
        res.status(500).send("Error registering user");
        console.error(error);
    }
});

// Handle login form submission
app.post('/login', async (req, res) => {
    try {
        const { name, password } = req.body;
        const user = await User.findOne({ name });

        if (user && await bcrypt.compare(password, user.password)) {
            req.session.username = user.name; // Store username in session
            res.redirect('/nhome');
        } else {
            res.status(400).send("Invalid username or password");
        }
    } catch (error) {
        res.status(500).send("Error logging in user: " + error.message);
        console.error(error);
    }
});

// Define Pet Schema
const petSchema = new mongoose.Schema({
    user: { type: String, required: true },
    breed: { type: String, required: true },
    gender: { type: String, required: true },
    height: { type: String, required: true },
    aggressive: { type: String, required: true },
    age: { type: String, required: true }
});

const Pet = mongoose.model('Pet', petSchema);

// Handle pet details form submission
app.post('/pet', async (req, res) => {
    try {
        const { breed, Gender, height, aggressive, age } = req.body;
        const username = req.session.username; // Retrieve username from session

        if (!username) {
            return res.status(403).send("User not authenticated");
        }

        const newPet = new Pet({
            user: username,  // Store username instead of userId
            breed,
            gender: Gender,
            height,
            aggressive,
            age
        });
        await newPet.save();

        req.session.petId = newPet._id; // Store pet ID in session
        res.redirect('/packageselect');
    } catch (error) {
        res.status(500).send("Error saving pet details");
        console.error(error);
    }
});

// Define Grooming Package Schema with username
const groomingPackageSchema = new mongoose.Schema({
    petId: { type: mongoose.Schema.Types.ObjectId, ref: 'Pet', required: true },
    packageName: { type: String, required: true },
    username: { type: String, required: true } // Add username to the schema
});

const GroomingPackage = mongoose.model('GroomingPackage', groomingPackageSchema);

// Handle grooming package form submission
app.post('/packageselect', async (req, res) => {
    try {
        const { package: packageName } = req.body;
        const petId = req.session.petId;
        const username = req.session.username; // Retrieve username from session

        if (!petId) {
            return res.status(403).send("Pet details not found. Please enter pet details first.");
        }
        if (!username) {
            return res.status(403).send("User not authenticated.");
        }

        const newGroomingPackage = new GroomingPackage({ petId, packageName, username }); // Save username with package
        await newGroomingPackage.save();

        res.redirect('/checkavailability');
    } catch (error) {
        res.status(500).send("Error saving grooming package details");
        console.error(error);
    }
});

const appointmentSchema = new mongoose.Schema({
    username: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
});

const Appointment = mongoose.model('Appointment', appointmentSchema);
function isAuthenticated(req, res, next) {
    if (req.session.username) {
        return next(); // User is authenticated, proceed to the next middleware
    } else {
        res.status(403).send("User not authenticated"); // User is not authenticated
    }
}

// Check Appointment Availability
app.post('/api/appointments', isAuthenticated, async (req, res) => {
    try {
        const { date, time } = req.body;
        const username = req.session.username;

        const appointmentExists = await Appointment.findOne({ date, time });
        if (appointmentExists) {
            res.status(400).json({ message: "This slot is already booked. Please select another time." });
        } else {
            const newAppointment = new Appointment({ username, date, time });
            await newAppointment.save();
            res.status(200).json({ message: "Appointment booked successfully!", redirectUrl: "/order" });
         
        }
    } catch (error) {
        console.error("Error checking appointment availability:", error);
        res.status(500).json({ message: "Error checking appointment availability" });
    }
});

app.get('/my-appointments', isAuthenticated, async (req, res) => {
    try {
        const username = req.session.username; // Get the logged-in user's username
        const appointments = await Appointment.find({ username }); // Fetch appointments for this user

        // Fetch the pet details for this user once
        const petDetails = await Pet.findOne({ user: username });
        const groomingPackageDetails = await GroomingPackage.findOne({ username }); 

        // Map over the appointments to create the details array for rendering
        const appointmentDetails = appointments.map((appointment) => ({
            username: appointment.username,
            petName: petDetails ? petDetails.breed : 'N/A', // Fetch breed as "pet name"
            selectedPackage: groomingPackageDetails ? groomingPackageDetails.packageName : 'N/A',
            date: appointment.date,
            time: appointment.time,
        }));

        // Render the appointments page and pass the appointment details
        res.render('my-appointments', { appointments: appointmentDetails });
    } catch (error) {
        console.error("Error fetching appointments:", error);
        res.status(500).send("Error fetching appointments");
    }
});

// Handle admin login form submission
app.post('/adminlogin', async (req, res) => {
    const { username, password } = req.body;
    
    // Check if admin credentials are correct (You may want to implement proper authentication)
    if (username === 'admin' && password === 'admin') {
        req.session.admin = username; // Store admin session
        res.redirect('/admindashboard'); // Redirect to admin dashboard
    } else {
        res.status(400).send("Invalid username or password"); // Handle invalid login
    }
});

app.get('/admindashboard', async (req, res) => {
    if (req.session.admin) {
        try {
            // Fetch all appointments
            const appointments = await Appointment.find();

            // Map over appointments to fetch associated pet and grooming package details
            const appointmentDetails = await Promise.all(appointments.map(async (appointment) => {
                const petDetails = await Pet.findOne({ user: appointment.username });
                const groomingPackageDetails = await GroomingPackage.findOne({ username: appointment.username });

                return {
                    username: appointment.username,
                    petName: petDetails ? petDetails.breed : 'No Pet', // Get pet name (breed)
                    selectedPackage: groomingPackageDetails ? groomingPackageDetails.packageName : 'No Package',
                    date: appointment.date,
                    time: appointment.time,
                };
            }));

            // Render the admin dashboard template with fetched appointment details
            res.render('admindashboard', { appointments: appointmentDetails });
        } catch (error) {
            console.error("Error fetching appointments:", error);
            res.status(500).send("Error fetching appointments");
        }
    } else {
        res.redirect('/adminlogin'); // Redirect to admin login if not authenticated
    }
});




// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
