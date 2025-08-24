
const router = require('express').Router();
const payment = require('../../controllers/finance/PaymentController');
const multer=require('multer');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
      cb(null, 'public/uploads/payment/'); 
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
  await payment.AllPayments(req, res);
});

router.get('/branch/:branch', async(req, res) => {
  await payment.branchWisePayments(req, res);
 });

router.get('/:id', async(req, res) => {
await payment.findPayment(req, res);
});
  
router.post('/', upload.single('file'), async(req, res) => {
await payment.addPayment(req, res);
});

router.put('/:id', upload.single('file'), async(req, res) => {
await payment.updatePayment(req, res);
});

router.delete('/:id', async(req, res) => {
await payment.deletePayment(req, res);
});


module.exports = router;
