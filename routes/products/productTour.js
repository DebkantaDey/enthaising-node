
const router = require('express').Router();
const tour = require('../../controllers/products/ProductTourController');
const multer = require('multer');


const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/uploads/tours/'); 
    
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname); 
    }
});



const upload = multer({
    storage: storage,  
    limits: { fileSize: 10 * 1024 * 1024 }, 
});


const uploadFields = upload.fields([
    
    { name: 'tourPhotos', maxCount: 5 },  
    { name: 'uploadTourPresentation', maxCount: 1 }  

]);




router.get('/', async (req, res) => {

    await tour.tours(req, res);

});


router.get('/branch/:branch', async (req, res) => {
    await tour.branchWiseTours(req, res);
});


router.get('/:id', async (req, res) => {
    await tour.findTour(req, res);
});


router.post('/add', uploadFields, async (req, res) => {
    await tour.addTour(req, res);
});


router.post('/update/:id', uploadFields, async (req, res) => {
    await tour.updateTour(req, res);
});


router.get('/delete/:id', async (req, res) => {
    await tour.deleteTour(req, res);
});


module.exports = router;

