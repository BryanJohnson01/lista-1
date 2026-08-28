var express = require("express");
var router = express.Router();

router.get("/", function (req, res) {
  res.render("pages/index", { retorno: null, valores: { salario: "" } });
});

router.post("/reajuste", function (req, res) {

  let salario = parseFloat(req.body.salario);
  let percentual = 0;
  let aumento = 0;
  let novoSalario = 0;

  if (salario <= 1400) {
    percentual = 0.15;
  } else if (salario <= 4500) {
    percentual = 0.10;
  } else if (salario <= 10000) {
    percentual = 0.075;
  } else {
    percentual = 0.05;
  }

  aumento = salario * percentual;
  novoSalario = salario + aumento;

  let jsonResult = {
    "salario": salario.toFixed(2),
    "percentual": (percentual * 100).toFixed(1).replace(".", ",") + "%",
    "aumento": aumento.toFixed(2),
    "novoSalario": novoSalario.toFixed(2)
  };
  res.render("pages/index", { retorno: jsonResult, valores: { salario: req.body.salario } });

});

module.exports = router;
