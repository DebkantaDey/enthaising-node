
const router = require('express').Router();
const hotel = require('../../controllers/products/ProductHotelController');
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
    await hotel.hotels(req, res);
});

router.get('/branch/:branch', async (req, res) => {
    await hotel.branchWiseHotels(req, res);
});

router.get('/:id', async (req, res) => {
    await hotel.findHotel(req, res);
});

router.post('/add', upload.single('image'), async (req, res) => {
    await hotel.addHotel(req, res);
});

router.post('/update/:id', upload.single('image'), async (req, res) => {
    await hotel.updateHotel(req, res);
});
router.get('/delete/:id', async (req, res) => {
    await hotel.deleteHotel(req, res);
});


module.exports = router;
