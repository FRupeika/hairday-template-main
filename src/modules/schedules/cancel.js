import { schedulesDays } from "./load.js"

import { scheduleCancel } from "../../services/schedule-cancel"

const periods = document.querySelectorAll(".period")

//gera evento click para cada periodo
periods.forEach((period) => {
    //captura o evento de click na lista

    period.addEventListener("click", async (event) => {
        if(event.target.classList.contains("cancel-icon")){

            const item = event.target.closest("li")

            //pega o id do agendamneto
            const {id} = item.dataset

            //confirma id selecionado
            if(id){

                //confirmação de cancelamento
                const isConfirm = confirm("Tem certeza que deseja cancelar o agendamento?")

                if(isConfirm){
                    //realiza o cancelamento
                    await scheduleCancel({id})
                    //recarrega a lista de agendamento
                    schedulesDays()
                }
            }
        }
    })
})