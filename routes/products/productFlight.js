
const router = require('express').Router();
const flight = require('../../controllers/products/ProductFlightController');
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
  limits: { fileSize: 10240 * 10240 * 5 } 
});



router.get('/', async(req, res) => {
  await flight.flights(req, res);
});

router.get('/branch/:branch', async(req, res) => {
  await flight.branchWiseflights(req, res);
 });

router.get('/:id', async(req, res) => {
await flight.findFlight(req, res);
});
  
router.post('/add', upload.single('image'), async(req, res) => {
await flight.addFlight(req, res);
});

router.post('/update/:id', upload.single('image'), async(req, res) => {
await flight.updateFlight(req, res);
});

router.get('/delete/:id', async(req, res) => {
await flight.deleteFlight(req, res);
});


module.exports = router;
