
const router = require('express').Router();
const supplier = require('../../controllers/products/ProductSupplierController');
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
  await supplier.supplier(req, res);
});

router.get('/branch/:branch', async(req, res) => {
  await supplier.branchWiseSupplier(req, res);
 });

router.get('/:id', async(req, res) => {
await supplier.findSupplier(req, res);
});
  
router.post('/add', upload.single('image'), async(req, res) => {
await supplier.addSupplier(req, res);
});

router.post('/update/:id', upload.single('image'), async(req, res) => {
await supplier.updateSupplier(req, res);
});

router.get('/delete/:id', async(req, res) => {
await supplier.deleteSupplier(req, res);
});


module.exports = router;
