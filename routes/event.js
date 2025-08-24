
const router = require('express').Router();
const event = require('../controllers/EventController');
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


router.get('/', async(req, res) => {
    await event.events(req, res);
});


router.get('/branch/:branch', async(req, res) => {
  await event.branchWiseEvents(req, res);
});


router.get('/:id', async(req, res) => {
  await event.findEvent(req, res);
});


router.post('/add', upload.single('image'), async(req, res) => {
  await event.addEvent(req, res);
});


router.post('/update/:id', upload.single('image'), async(req, res) => {
  await event.updateEvent(req, res);
});


router.get('/delete/:id', async(req, res) => {
  await event.deleteEvent(req, res);
});


module.exports = router;
 
 

  

   
 
