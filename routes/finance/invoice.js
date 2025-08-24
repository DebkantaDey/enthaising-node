
const router = require('express').Router();
const invoice = require('../../controllers/finance/InvoiceController');
const multer=require('multer');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
      cb(null, 'public/uploads/invoice/'); 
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
  await invoice.Invoices(req, res);
});

router.get('/branch/:branch', async(req, res) => {
  await invoice.branchWiseInvoice(req, res);
 });

router.get('/:id', async(req, res) => {
await invoice.findInvoice(req, res);
});
  
router.post('/add', upload.single('file'), async(req, res) => {
await invoice.addInvoice(req, res);
});

router.post('/update/:id', upload.single('file'), async(req, res) => {
await invoice.updateInvoice(req, res);
});

router.get('/delete/:id', async(req, res) => {
await invoice.deleteInvoice(req, res);
});


module.exports = router;
