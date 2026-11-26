import { schedulesDays } from "../schedules/load"

//seleciona o input de data
const selectedDate = document.getElementById("date")

//recarrega alista de horarios quando o input de data mudar
selectedDate.onchange = () => schedulesDays()
