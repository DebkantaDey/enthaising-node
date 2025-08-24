
const router = require('express').Router();
const agent = require('../../controllers/products/ProductAgentController');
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
  await agent.agent(req, res);
});

router.get('/branch/:branch', async(req, res) => {
  await agent.branchWiseAgent(req, res);
 });

router.get('/:id', async(req, res) => {
await agent.findAgent(req, res);
});
  
router.post('/add', upload.single('image'), async(req, res) => {
await agent.addAgent(req, res);
});

router.post('/update/:id', upload.single('image'), async(req, res) => {
await agent.updateAgent(req, res);
});

router.get('/delete/:id', async(req, res) => {
await agent.deleteAgent(req, res);
});


module.exports = router;
