
const router = require('express').Router();
const { query, validationResult } = require('express-validator');
const admin = require('../../controllers/admin/AdminController');

router.get('/dashboard/:branch', 
    [
        query('filter').optional().isIn(['year', 'month', 'last7days', 'thisquarter']),
        query('value').optional().isString().trim().escape()
      ],
    async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    await admin.dashboard(req, res);
});



module.exports = router;
