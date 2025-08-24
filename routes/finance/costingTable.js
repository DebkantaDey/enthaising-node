
const router = require('express').Router();
const costing = require('../../controllers/finance/CostingTableController');
const multer=require('multer');


router.get('/', async(req, res) => {
    await costing.costing(req, res);
});

router.get('/branch/:branch', async(req, res) => {
  await costing.branchWiseCostings(req, res);
});

router.get('/:id', async(req, res) => {
  await costing.findCostingTables(req, res);
});

router.post('/add', async(req, res) => {
  await costing.addCostingTable(req, res);
});

router.post('/update/:id', async(req, res) => {
  await costing.updateCosting(req, res);
});

router.delete('/:id', async(req, res) => {
  await costing.deleteCosting(req, res);
});

router.post('/check/booking', async(req, res) => {
  console.log('/check/booking  costing Table:----', req);
  
  await costing.checkCosting(req, res);
});

module.exports = router;
