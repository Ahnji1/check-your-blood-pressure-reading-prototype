// External dependencies
const express = require('express')

const router = express.Router()

router.post('/result-page-routing', function(req, res) {
  intSystolic = Number(req.session.data.systolic)
  intDiastolic = Number(req.session.data.diastolic)
  readingMethod = req.session.data.readingMethod

  if (readingMethod == "home") {
    if (intSystolic == 98 && intDiastolic == 65) {
      res.redirect('/result-home-healthy-98')
    } else if (intSystolic == 134 && intDiastolic == 68) {
      res.redirect('/result-home-slightly-raised-134')
    } else if (intSystolic == 115 && intDiastolic == 85) {
      res.redirect('/result-home-high-115')
    } else if (intSystolic == 121 && intDiastolic == 91) {
      res.redirect('/result-home-high-121')
    } else if (intSystolic == 120 && intDiastolic == 100) {
      res.redirect('/result-home-problem')
    } else {
      res.redirect('/result-home-problem')
    }
  } else if (readingMethod == "clinic-pharmacy") {
    if (intSystolic == 95 && intDiastolic == 65) {
      res.redirect('/result-clinic-healthy-95')
    } else if (intSystolic == 121 && intDiastolic == 91) {
      res.redirect('/result-clinic-high-121')
    } else if (intSystolic == 150 && intDiastolic == 65) {
      res.redirect('/result-clinic-problem')
    } else {
      res.redirect('/result-clinic-problem')
    }
  } else {
    res.redirect('/result-home-problem')
  }
})

module.exports = router
