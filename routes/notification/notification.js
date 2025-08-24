
const router = require('express').Router();
const notification = require('../../controllers/NotificationController');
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


router.get('/:branch/:id', async (req, res) => {
    await notification.notifications(req, res);
});

router.get('/read/:branch/:id', async (req, res) => {
    await notification.markAsRead(req, res);
});

module.exports = router;
