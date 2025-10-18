let express = require('express');
let mongoose = require('mongoose');
let cors = require('cors');
let dotenv = require('dotenv');
let Enquiry = require('./models/enquiries');

dotenv.config();
let app = express();

app.use(express.json());
app.use(cors());
app.post('/signup', async (req, res) => {
  try {
    let newUser = new Enquiry({
      name: req.body.name,
      email: req.body.email,
      password: req.body.password,
    });
    await newUser.save();
    res.send({ status: true, msg: "Signup successful now you can login", data: newUser });
  } catch (err) {
    res.send({ status: false, msg: "Error during signup", data: err });
  }
});
app.delete('/delete', async (req, res) => {
  Enquiry.findByIdAndDelete(req.body.id)
  .then((deleted) => {
    if (!deleted) return res.send({ status: false, msg: "Enquiry not found" });
    res.send({ status: true, msg: "Enquiry deleted successfully" });
  }).catch((err) => {
    res.send({ status: false, msg: "Error deleting enquiries", data: err });
  });
});
app.post('/signin', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await Enquiry.findOne({ email });
    if (!user) return res.send({ status: false, msg: "User not found please create account first" });

    if (user.password !== password)
      return res.send({ status: false, msg: "Incorrect password" });

    res.send({ status: true, msg: "Login successful", data: user });
  } catch (err) {
    res.send({ status: false, msg: "Error signing in", data: err });
  }
});
app.put('/forgetpassword', async (req, res) => {
  try {
    const { email, newpassword } = req.body;
    const user = await Enquiry.findOneAndUpdate(
      { email },
      { password: newpassword },
      { new: true }
    );

    if (!user) return res.send({ status: false, msg: "User not found" });
    res.send({ status: true, msg: "Password updated successfully", data: user });
  } catch (err) {
    res.send({ status: false, msg: "Error updating password", data: err });
  }
});
mongoose.connect(process.env.dburl)
  .then(() => {
    console.log("✅ Connected to MongoDB");
    app.listen(process.env.port, () => {
      console.log(`🚀 Server running on port ${process.env.port}`);
    });
  })
  .catch((err) => console.log("❌ DB Connection Error:", err));