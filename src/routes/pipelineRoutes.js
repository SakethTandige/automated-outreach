const express = require("express");
const router = express.Router();
const prospeoService =
    require("../services/prospeoService");
const eazyReachService =
    require("../services/eazyreachService");
const oceanService =
    require("../services/oceanService");

router.post("/run", async (req, res) => {

    const { domain } = req.body;

    const companies =
        await oceanService.findSimilarCompanies(domain);

    const contacts =
        await prospeoService.findDecisionMakers(companies);

    const contactsWithEmails =
        await eazyReachService.findEmails(contacts);

    res.json({
        seedDomain: domain,
        companies,
        contactsWithEmails
    });

});
router.post("/run", async (req, res) => {

    try {

        const { domain } = req.body;

        if (!domain) {
            return res.status(400).json({
                error: "Domain is required"
            });
        }

        // existing code

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});

module.exports = router;