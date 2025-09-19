const registro = require("../data/produtos.data");

const listar = (req, res) => {
    res.send(registro).end();
};

const buscar = (req, res) => {
    const id = req.params.id;

    var user;

    registro.forEach((registro, index) => {
        if(registro.id === id) {
            user = registro;
        }
    });

    if(user === "") user = "Não encontrado";

    res.send(user).end();
};

const cadastrar = (req, res) => {
  const data = req.body;
  registro.push(data);  
  res.send(201).send("Cadastrado com Sucesso").end();
};
module.exports = {
    listar,
    buscar,
    cadastrar
}