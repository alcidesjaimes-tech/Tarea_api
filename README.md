-- Utilizando el programa para verificarr las salidad de los Endpoints HTTPie
-- Para agregar al estudiante
Ejecutar metodo POST
http://localhost:3000/students
{
  "id": 1,
  "firstName": "Juan",
  "lastName": "Pérez",
  "age": 20,
  "email": "juan.perez@email.com",
  "phone": "+503 7000 0000",
  "address": {
    "country": "El Salvador",
    "city": "San Salvador"
  },
  "isActive": true,
  "courses": ["Matemáticas", "Programación", "Base de Datos"]
}

-- Para consultat al estudiante
http://localhost:3000/students/1
-- Salida
{
  "id": "1",
  "firstName": "Juan",
  "lastName": "Pérez",
  "age": 20,
  "email": "juan.perez@email.com",
  "phone": "+503 7000 0000",
  "address": {
    "country": "El Salvador",
    "city": "San Salvador"
  }
}

-- Para actualizar estudainte 

http://localhost:3000/students-up/1

ingresar en el body

{ "firstName": "Carlos",
  "lastName": "Ochoa"}

  -- Resultado

  {
  "mensaje": "Estudiante 1 actualizado",
  "datos": {
    "firstName": "Carlos",
    "lastName": "Ochoa"
  }
}

--para eliminar
http://localhost:3000/students-del/1

{
  "mensaje": "Estudiante con ID 1 eliminado con éxito"
}


