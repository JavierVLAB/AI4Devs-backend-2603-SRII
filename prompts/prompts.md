vamos a hacer lo siguiente:

vamos a crear 2 endpoints para manipular la lista de candidatos de una aplicacion en una interfaz tipo kanban

GET /position/:id/candidates

Este endpoint recogera los candidatos en proceso para una determinada posicion positionID. debe devolver los daots

Nombre completo del candidato de la tabla candidate
current_interview_step, en que fase del proceso esta el candidato

la puntuacion medi del candidato. cada entrevista tiene su score

PUT /candidates/:id/stage

este endpoint actualizara la etapa del candidato movido, permite modificar la fase actual del proceso de entrevista en la que se encuentra el candidato

Por favor, revisa esta tarea y crea un plan, revisa el proyecto y dime que es lo que hay que hacer, tomando encuenta las mejores practicas
