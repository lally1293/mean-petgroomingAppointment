require('dotenv').config(); // Load environment variables

const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');
const bcrypt = require('bcrypt');
const session = require('express-session');
const MongoStore = require('connect-mongo');

const app = express();

// Use PORT from environment or fallback to 3000
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public'));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// MongoDB connection using environment variable
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Connected to MongoDB"))
    .catch((error) => console.error("MongoDB connection failed:", error));

// Configure sessions to use MongoDB (Atlas)
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: process.env.MONGO_URI
    }),
    cookie: { maxAge: 1000 * 60 * 60 * 24 } // 1 day
}));

// =================== Schemas & Models ===================

// User Schema with password hashing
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

// Pet Schema
const petSchema = new mongoose.Schema({
    user: { type: String, required: true },
    breed: { type: String, required: true },
    gender: { type: String, required: true },
    height: { type: String, required: true },
    aggressive: { type: String, required: true },
    age: { type: String, required: true }
});

const Pet = mongoose.model('Pet', petSchema);

// Grooming Package Schema
const groomingPackageSchema = new mongoose.Schema({
    petId: { type: mongoose.Schema.Types.ObjectId, ref: 'Pet', required: true },
    packageName: { type: String, required: true },
    username: { type: String, required: true }
});

const GroomingPackage = mongoose.model('GroomingPackage', groomingPackageSchema);

// Appointment Schema
const appointmentSchema = new mongoose.Schema({
    username: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true }
});

const Appointment = mongoose.model('Appointment', appointmentSchema);

// =================== Middleware ===================
function isAuthenticated(req, res, next) {
    if (req.session.username) return next();
    res.status(403).send("User not authenticated");
}

// =================== Routes ===================

// Landing & Auth
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'landing.html')));
app.get('/adminlogin', (req, res) => res.sendFile(path.join(__dirname, 'adminlogin.html')));
app.get('/register', (req, res) => res.sendFile(path.join(__dirname, 'register.html')));
app.get('/login', (req, res) => res.sendFile(path.join(__dirname, 'login.html')));
app.get('/nhome', (req, res) => req.session.username ? res.sendFile(path.join(__dirname, 'nhome.html')) : res.redirect('/login'));
app.get('/api/session', (req, res) => res.json({ user: req.session.username || null }));
app.get('/petdetails', (req, res) => res.sendFile(path.join(__dirname, 'petdetails.html')));
app.get('/packageselect', (req, res) => res.sendFile(path.join(__dirname, 'packageselect.html')));
app.get('/checkavailability', (req, res) => res.sendFile(path.join(__dirname, 'checkavailability.html')));
app.get('/order', (req, res) => res.sendFile(path.join(__dirname, 'order.html')));

// Registration
app.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const newUser = new User({ name, email, password });
        await newUser.save();
        console.log(`User registered: ${newUser}`);
        res.redirect("/login");
    } catch (error) {
        res.status(500).send("Error registering user");
        console.error(error);
    }
});

// Login
app.post('/login', async (req, res) => {
    try {
        const { name, password } = req.body;
        const user = await User.findOne({ name });
        if (user && await bcrypt.compare(password, user.password)) {
            req.session.username = user.name;
            res.redirect('/nhome');
        } else {
            res.status(400).send("Invalid username or password");
        }
    } catch (error) {
        res.status(500).send("Error logging in user: " + error.message);
        console.error(error);
    }
});

// Pet details
app.post('/pet', async (req, res) => {
    try {
        const { breed, Gender, height, aggressive, age } = req.body;
        const username = req.session.username;
        if (!username) return res.status(403).send("User not authenticated");

        const newPet = new Pet({ user: username, breed, gender: Gender, height, aggressive, age });
        await newPet.save();
        req.session.petId = newPet._id;
        res.redirect('/packageselect');
    } catch (error) {
        res.status(500).send("Error saving pet details");
        console.error(error);
    }
});

// Grooming package
app.post('/packageselect', async (req, res) => {
    try {
        const { package: packageName } = req.body;
        const petId = req.session.petId;
        const username = req.session.username;

        if (!petId) return res.status(403).send("Pet details not found. Please enter pet details first.");
        if (!username) return res.status(403).send("User not authenticated.");

        const newGroomingPackage = new GroomingPackage({ petId, packageName, username });
        await newGroomingPackage.save();
        res.redirect('/checkavailability');
    } catch (error) {
        res.status(500).send("Error saving grooming package details");
        console.error(error);
    }
});

// Appointment booking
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

// View my appointments
app.get('/my-appointments', isAuthenticated, async (req, res) => {
    try {
        const username = req.session.username;
        const appointments = await Appointment.find({ username });

        const petDetails = await Pet.findOne({ user: username });
        const groomingPackageDetails = await GroomingPackage.findOne({ username });

        const appointmentDetails = appointments.map((appointment) => ({
            username: appointment.username,
            petName: petDetails ? petDetails.breed : 'N/A',
            selectedPackage: groomingPackageDetails ? groomingPackageDetails.packageName : 'N/A',
            date: appointment.date,
            time: appointment.time,
        }));

        res.render('my-appointments', { appointments: appointmentDetails });
    } catch (error) {
        console.error("Error fetching appointments:", error);
        res.status(500).send("Error fetching appointments");
    }
});

// Admin login
app.post('/adminlogin', async (req, res) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === 'admin') {
        req.session.admin = username;
        res.redirect('/admindashboard');
    } else {
        res.status(400).send("Invalid username or password");
    }
});

// Admin dashboard
app.get('/admindashboard', async (req, res) => {
    if (req.session.admin) {
        try {
            const appointments = await Appointment.find();

            const appointmentDetails = await Promise.all(appointments.map(async (appointment) => {
                const petDetails = await Pet.findOne({ user: appointment.username });
                const groomingPackageDetails = await GroomingPackage.findOne({ username: appointment.username });

                return {
                    username: appointment.username,
                    petName: petDetails ? petDetails.breed : 'No Pet',
                    selectedPackage: groomingPackageDetails ? groomingPackageDetails.packageName : 'No Package',
                    date: appointment.date,
                    time: appointment.time,
                };
            }));

            res.render('admindashboard', { appointments: appointmentDetails });
        } catch (error) {
            console.error("Error fetching appointments:", error);
            res.status(500).send("Error fetching appointments");
        }
    } else {
        res.redirect('/adminlogin');
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
