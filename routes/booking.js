
const router = require('express').Router();
const booking = require('../controllers/BookingController');
const multer=require('multer');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
      cb(null, 'public/uploads/'); 
  },
  filename: (req, file, cb) => {
      cb(null, Date.now() + '-' + file.originalname); 
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10240 * 10240 * 5 } 
});


router.get('/', async(req, res) => {
    await booking.booking(req, res);
});

router.get('/branch/:branch', async(req, res) => {
  await booking.branchWiseBookings(req, res);
});

router.get('/:id', async(req, res) => {
  await booking.findBooking(req, res);
});

router.post('/add', upload.single('image'), async(req, res) => {
  await booking.addBooking(req, res);
});

router.post('/update/:id', upload.single('image'), async(req, res) => {
  await booking.updateBooking(req, res);
});

router.get('/delete/:id', async(req, res) => {
  await booking.deleteBooking(req, res);
});

router.post('/check/booking', upload.single('id'), async(req, res) => {
  console.log('/check/booking booking:----', req);
  
  await booking.checkBooking(req, res);
});


module.exports = router;
