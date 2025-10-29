const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const sequelize = require('./config/database');
const userRoutes = require('./routes/userRoutes');
const roleRoutes = require('./routes/roleRoutes');
const specialtyRoutes = require('./routes/specialtyRoutes');
const doctorProfileRoutes = require('./routes/doctorProfileRoutes');
const availabilitySlotRoutes = require('./routes/availabilitySlotRoutes');



// Import your models to register them with Sequelize
const  users=require('./models/User');
const specialties=require('./models/Specialty')
const doctor_profiles=require('./models/DoctorProfile')
const availability_slots=require('./models/AvailabilitySlot')

dotenv.config();





const app = express();
app.use(express.json());
app.use(cors());

// Routes
app.use('/api/users', userRoutes);
app.use('/api/roles', roleRoutes);
app.use('/api/specialties', specialtyRoutes);
app.use('/api/doctor-profiles', doctorProfileRoutes);
app.use('/api/availability-slots', availabilitySlotRoutes);



sequelize.authenticate()
  .then(() => console.log('✅ Database connected'))
  .then(() => sequelize.sync({ alter: true }))
  .then(async () => {
    console.log('✅ Ready!');
  })
  .catch(err => console.error('❌ Database error:', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
