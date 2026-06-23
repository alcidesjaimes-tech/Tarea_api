import express from 'express';
//CREAR INSTANCIAS DE EXPRESS

const app = express();
const PORT = 3000;

const student = {
  id: 1,
  firstName: "Juan",
  lastName: "Pérez",
  age: 20,
  email: "juan.perez@email.com",
  phone: "+503 7000 0000",
  address: {
    country: "El Salvador",
    city: "San Salvador"
  },
  isActive: true,
  courses: ["Matemáticas", "Programación", "Base de Datos"]
};

//ESPECIFICAR QUE TRABAJAREMMOS CON JSON
app.use(express.json());

//ENDPOINTS

// Base de datos temporal en memoria
let students = [];

// Endpoint POST para guardar un estudiante
app.post('/students', (req, res) => {
  const newStudent = req.body;

  // Validación básica
  
  if (!newStudent.id || !newStudent.firstName || !newStudent.lastName 
    || !newStudent.age || !newStudent.email || !newStudent.phone 
    || !newStudent.address || !newStudent.address.country || !newStudent.address.city) {
    return res.status(400).json({ 
      error: "El 'id' y 'firstName y lastName y age y email y phone y address y country y city' son obligatorios." 
    });
  }

  // Guardar en el arreglo
  students.push(newStudent);

  // Responder con estatus 201 (Creado) y el objeto guardado
  res.status(201).json({
    message: "Estudiante guardado con éxito",
    data: newStudent
  });
});

app.get('/students/:id', (req, res) => {
    const idStudents = req.params.id;
    // Lógica para buscar el usuario en la base de datos usando idUsuario
    res.json({ id: idStudents, firstName: "Juan",lastName: "Pérez", age: 20, 
        email: "juan.perez@email.com" ,phone: "+503 7000 0000",
  address: {
    country: "El Salvador",
    city: "San Salvador" }});
});

app.put('/students-up/:id', (req, res) => {
    const idEstudiante = req.params.id; // Captura el ID de la URL
    const datosActualizados = req.body; // Captura los nuevos datos del body
    
    // Lógica para actualizar en la base de datos
    res.json({ mensaje: `Estudiante ${idEstudiante} actualizado`, datos: datosActualizados });
});


app.delete('/students-del/:id', (req, res) => {
    const studentId = req.params.id;
    
    // Lógica para borrar el registro en la base de datos
    // ...
    
    // Buenas prácticas: Responder con 204 (Sin contenido) o un mensaje de confirmación
    res.status(200).json({ mensaje: `Estudiante con ID ${studentId} eliminado con éxito` });
});
//app.get("/", (req, res) => {
  //  res.status(200).json({message: "Enpoints de obtener datos de la base de datos"});
//});

//CREAR MI PRIMER ENDPOINT

app.get("/test", (req, res) => {
    //Buscar en la base de datos
    console.log("Alguien consulto el endpoint");
    res.status(200).json({message: "Hola desde mi primer API, del MINED 👌👌"});
});


app.post("/create", (req, res) => {
    //Recibir datos del cliente
    const {name,age} = req.body;
    if(!name || !age){
        return res.status(400).json({message: "Faltan datos obligatorios"});
    }
    //console.log("Alguien envio datos al endpoint");
    res.status(201).json({message: `Hola ${name}, gracias por enviar tus datos`});
});


//CREAR EL SERVIDOR

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT} 🤖🤖🤖`);
});

