var express = require("express");
var router = express.Router();

router.get("/", function (req, res) {
  res.render("pages/index", { retorno: null, valores: { idade: "" } });
});

router.post("/classificar", function (req, res) {

  let idade = parseInt(req.body.idade);
  let categoria = "";

  if (idade >= 5 && idade <= 7) {
    categoria = "Infantil A";
  } else if (idade >= 8 && idade <= 10) {
    categoria = "Infantil B";
  } else if (idade >= 11 && idade <= 13) {
    categoria = "Juvenil A";
  } else if (idade >= 14 && idade <= 17) {
    categoria = "Juvenil B";
  } else if (idade >= 18) {
    categoria = "Sênior";
  } else {
    categoria = "Idade inválida para classificação";
  }

  let jsonResult = { "idade": idade, "categoria": categoria };
  res.render("pages/index", { retorno: jsonResult, valores: { idade: req.body.idade } });

});

module.exports = router;
