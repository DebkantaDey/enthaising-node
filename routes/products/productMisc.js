
const router = require('express').Router();
const misc = require('../../controllers/products/ProductMiscController');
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
    await misc.miscs(req, res);
});

router.get('/branch/:branch', async (req, res) => {
    await misc.branchWiseMics(req, res);
});

router.get('/:id', async (req, res) => {
    await misc.findMisc(req, res);
});

router.post('/add', upload.single('image'), async (req, res) => {
    await misc.addMisc(req, res);
});

router.post('/update/:id', upload.single('image'), async (req, res) => {
    await misc.updateMisc(req, res);
});
router.get('/delete/:id', async (req, res) => {
    await misc.deleteMisc(req, res);
});


module.exports = router;
