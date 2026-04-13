import mongoose from "mongoose";
const dbUser = "discolados";
const dbPassword = "FatecRecords";

const connect = () => {
    mongoose.connect(
        `mongodb+srv://${dbUser}:${dbPassword}@cluster0.feachcg.mongodb.net/api-disco?retryWrites=true&w=majority`
    );

    const connection = mongoose.connection;

    connection.on("error", () => {
        console.log("Erro ao conectar com o mongoDB.");
    });

    connection.on("open", () => {
        console.log("Conectado ao mongoDB com sucesso!");
    });
};
connect();

export default mongoose;