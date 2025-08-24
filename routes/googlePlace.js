const router = require('express').Router();
const googlePlace = require('../controllers/GooglePlaceController')

router.get('/location', async (req, res) => {
    await googlePlace.getDataByLocation(req, res);
})
router.get('/place-id', async (req, res) => {
    await googlePlace.getHotelByPlaceID(req, res);
})

module.exports = router;