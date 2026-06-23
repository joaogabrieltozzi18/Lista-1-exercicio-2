const express = require("express");
const router = express.Router();
const { body, validationResult } = require("express-validator");

router.get("/", (req, res) => {

    res.render("pages/index", {
        erros: null,
        resultado: null,
        valores: { diasemana: "" }
    });

});

router.post(

    "/classificar",

    
    body("diasemana")
        .isInt({ min: 1, max: 7 })
        .withMessage("Digite um número entre 1 e 7."),

    (req, res) => {

        
        const errors = validationResult(req);

        
        if (!errors.isEmpty()) {

            return res.render("pages/index", {
                erros: errors,
                resultado: null,
                valores: req.body
            });

        }

       
        let diasemana = parseInt(req.body.diasemana);

        let categoria = "";

        
        if (diasemana == 1) {

            categoria = "Domingo";

        } else if (diasemana == 2) {

            categoria = "Segunda-Feira";

        } else if (diasemana == 3) {

            categoria = "Terça-Feira";

        } else if (diasemana == 4) {

            categoria = "Quarta-Feira";

        } else if (diasemana == 5) {

            categoria = "Quinta-Feira";

        } else if (diasemana == 6) {

            categoria = "Sexta-Feira";

        } else if (diasemana == 7) {

            categoria = "Sábado";

        } else {

            categoria = "Valor inválido";

        }

       
        let objJson = {
            categoria: categoria
        };

       
        return res.render("pages/index", {
            erros: null,
            resultado: objJson,
            valores: req.body
        });

    }

);

module.exports = router;