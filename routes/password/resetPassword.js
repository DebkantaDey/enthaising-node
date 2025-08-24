
const router = require('express').Router();
const resetPassword = require('../../controllers/auth/ResetPasswordController');
const multer=require('multer');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
      cb(null, 'public/uploads/'); // Specify the directory where uploaded files will be stored
  },
  filename: (req, file, cb) => {
      cb(null, Date.now() + '-' + file.originalname); // Set the filename
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10240 * 10240 * 5 } // Set the file size limit (optional)
});

router.post('/forget-password', upload.single('image'), async(req, res) => {
  await resetPassword.sendForgotPasswordEmail(req, res);
});

router.post('/reset-password', upload.single('image'), async(req, res) => {
  await resetPassword.resetPassword(req, res);
});

module.exports = router;
