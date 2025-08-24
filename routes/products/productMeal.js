
const router = require('express').Router();
const meal = require('../../controllers/products/ProductMealController');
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
    await meal.meals(req, res);
});

router.get('/branch/:branch', async(req, res) => {
  await meal.branchWiseMeal(req, res);
});

router.get('/:id', async(req, res) => {
  await meal.findMeal(req, res);
});

router.post('/add', upload.single('image'), async(req, res) => {
  await meal.addMeal(req, res);
});

router.post('/update/:id', upload.single('image'), async(req, res) => {
  await meal.updateMeal(req, res);
});

router.get('/delete/:id', async(req, res) => {
  await meal.deleteMeal(req, res);
});


module.exports = router;
