
const router = require('express').Router();
const costing = require('../../controllers/finance/CostingController');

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
    await costing.costing(req, res);
});

router.get('/branch/:branch', async(req, res) => {
  await costing.branchWiseCostings(req, res);
});
router.get('/destination/:destination', async(req, res) => {
  await costing.destinationWiseData(req, res);
});

router.get('/:id', async(req, res) => {
  await costing.findCosting(req, res);
});

router.post('/add', upload.single('image'), async(req, res) => {
  await costing.addCosting(req, res);
});

router.put('/update/:id', upload.single('image'), async(req, res) => {
  await costing.updateCosting(req, res);
});

router.delete('/delete/:id', async(req, res) => {
  await costing.deleteCosting(req, res);
});
router.post('/convert_booking/:id', async(req, res) => {
  await costing.costingConvertToBooking(req, res);
});

router.post('/check/costing', upload.single('id'), async(req, res) => {
  console.log('/check/costing  costing.js:----');
  
  await costing.checkCosting(req, res);
});

module.exports = router;
