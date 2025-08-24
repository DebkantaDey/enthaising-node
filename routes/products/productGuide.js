
const router = require('express').Router();
const guide = require('../../controllers/products/ProductGuideController');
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
    await guide.guides(req, res);
});

router.get('/branch/:branch', async (req, res) => {
    await guide.branchWiseGuides(req, res);
});

router.get('/:id', async (req, res) => {
    await guide.findGuide(req, res);
});

router.post('/add', upload.single('image'), async (req, res) => {
    await guide.addGuide(req, res);
});

router.post('/update/:id', upload.single('image'), async (req, res) => {
    await guide.updateGuide(req, res);
});
router.get('/delete/:id', async (req, res) => {
    await guide.deleteGuide(req, res);
});


module.exports = router;
