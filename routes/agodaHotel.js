const router = require('express').Router();
const agoda = require('../controllers/AgodaHotelController')

router.get('/auto-complete', async (req, res) => {
    await agoda.hotelsAutoComplete(req, res);
})
router.get('/search-overnight', async (req, res) => {
    await agoda.hotelSearchOverNight(req, res);
})
router.get('/details', async (req, res) => {
    await agoda.hotelDetails(req, res);
})

module.exports = router;