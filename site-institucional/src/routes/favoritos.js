var express = require("express");
var router = express.Router();

var favoritoController = require("../controllers/favoritoController");

router.get("/listar/:idUsuario", function (req, res) {
    favoritoController.listar(req, res);
});

router.post("/adicionar", function (req, res) {
    favoritoController.adicionar(req, res);
});

router.delete("/remover", function (req, res) {
    favoritoController.remover(req, res);
});

router.get("/plataformas/:idUsuario", function (req, res) {
    favoritoController.contarPorPlataforma(req, res);
});

router.get("/generos/:idUsuario", function (req, res) {
    favoritoController.contarPorGenero(req, res);
});

module.exports = router;
