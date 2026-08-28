var express = require("express");
var router = express.Router();

router.get("/", function (req, res) {
  res.render("pages/index", { retorno: null, valores: { numero: "" } });
});

router.post("/dia", function (req, res) {

  let numero = parseInt(req.body.numero);
  let dia = "";

  switch (numero) {
    case 1:
      dia = "Domingo";
      break;
    case 2:
      dia = "Segunda-feira";
      break;
    case 3:
      dia = "Terça-feira";
      break;
    case 4:
      dia = "Quarta-feira";
      break;
    case 5:
      dia = "Quinta-feira";
      break;
    case 6:
      dia = "Sexta-feira";
      break;
    case 7:
      dia = "Sábado";
      break;
    default:
      dia = "Valor inválido!";
  }

  let jsonResult = { "numero": numero, "dia": dia };
  res.render("pages/index", { retorno: jsonResult, valores: { numero: req.body.numero } });

});

module.exports = router;
