
const router = require('express').Router();
const backoffice = require('../../controllers/backoffice/BackofficeController');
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
    await backoffice.backOffice(req, res);
});

router.get('/branch/:branch', async (req, res) => {
    await backoffice.branchWiseBackOffice(req, res);
});

router.get('/:userId', async (req, res) => {
    await backoffice.findBackOffice(req, res);
});

router.post('/add', upload.single('image'), async (req, res) => {
    await backoffice.addBackoffice(req, res);
});

router.post('/update/:id', upload.single('image'), async (req, res) => {
    await backoffice.updateBackoffice(req, res);
});

router.get('/delete/:id', upload.single('image'), async (req, res) => {
    await backoffice.deleteBackoffice(req, res);
});

module.exports = router;
