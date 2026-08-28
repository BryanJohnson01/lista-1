var express = require("express");
var router = express.Router();

router.get("/", function (req, res) {
  res.render("pages/index", { retorno: null, valores: { nota1: "", nota2: "" } });
});

router.post("/media", function (req, res) {

  let nota1 = parseFloat(req.body.nota1);
  let nota2 = parseFloat(req.body.nota2);

  let media = (nota1 + nota2) / 2;

  let conceito = "";

  if (media > 9.0 && media <= 10.0) {
    conceito = "A";
  } else if (media > 7.5 && media <= 9.0) {
    conceito = "B";
  } else if (media > 6.0 && media <= 7.5) {
    conceito = "C";
  } else if (media > 4.0 && media <= 6.0) {
    conceito = "D";
  } else {
    conceito = "E";
  }

  let jsonResult = { "nota1": nota1, "nota2": nota2, "media": media.toFixed(2), "conceito": conceito };
  res.render("pages/index", { retorno: jsonResult, valores: { nota1: req.body.nota1, nota2: req.body.nota2 } });

});

module.exports = router;
