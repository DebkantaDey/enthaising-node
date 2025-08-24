
const router = require('express').Router();
const auth = require('../../controllers/auth/AuthController');
const multer=require('multer');
const {verifyToken}=require('../../middlewares/verifyToken');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
      cb(null, 'uploads/'); // Specify the directory where uploaded files will be stored
  },
  filename: (req, file, cb) => {
      cb(null, Date.now() + '-' + file.originalname); // Set the filename
  }
});
const upload = multer({ storage: storage });


router.post('/login', upload.single('image'), async (req, res) => {
  await auth.login(req, res);
});

router.get('/current-user', verifyToken, async(req, res) => {
    await auth.currentUser(req,res);
});

router.get('/logout', verifyToken, async(req, res) => {
  await auth.logout(req,res);
});


module.exports = router;
