
const router = require('express').Router();
const transport = require('../../controllers/products/ProductTransportController');
const multer = require('multer');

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


router.get('/', async (req, res) => {
    await transport.transports(req, res);
});
router.get('/branch/:branch', async (req, res) => {
    await transport.branchWiseTransports(req, res);
});

router.get('/:id', async (req, res) => {
    await transport.findTransPort(req, res);
});

router.post('/add', upload.single('image'), async (req, res) => {
    await transport.addTransPort(req, res);
});

router.post('/update/:id', upload.single('image'), async (req, res) => {
    await transport.updateTransPort(req, res);
});

router.post('/delete/:id', upload.single('image'), async (req, res) => {
    await transport.deleteTransPort(req, res);
});

module.exports = router;
