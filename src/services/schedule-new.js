import { apiConfig } from "./api-config";

export async function scheduleNew ({id, name, when}) {
    try {
        //Requisição para enviar os dados do agendamento
        await fetch(`${apiConfig.baseURL}/schedules`, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"  

            },
            body: JSON.stringify({id, name, when})
        })

        alert("Agendamento realizado com sucesso.")
    } catch (error) {
        consoçe.log(error)
        alert("Não foi possivel agendar o horario, tente novamente")
    }
}