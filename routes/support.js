
const router = require('express').Router();
const support = require('../controllers/SupportController');
const multer = require('multer');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/uploads/attachment/');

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
    await support.getAllTickets(req, res);
});

router.get('/branch/:branch', async (req, res) => {
    await support.getBranchWiseTickets(req, res);
});


router.get('/sender/:ticketId', async (req, res) => {
    await support.getTicketsByTicketId(req, res);
});

router.post('/reply/:id', upload.single('attachment'), async (req, res) => {
    await support.ReplyToTicket(req, res);
});

router.post('/status/:id', async (req, res) => {
    await support.updateTicketStatus(req, res);
});


router.post('/add', upload.single('attachment'), async (req, res) => {
    console.log(req.body);
    await support.createTicket(req, res);
});

router.post('/get-ticket-by-email', async (req, res) => {
    console.log("Getting ticket data");
    await support.getTicketByEmail(req, res);
});

router.get('/get-tickets', async (req, res) => {
    console.log("Getting ticket data");
    await support.getTicketsByEmail(req, res);
});

module.exports = router;

