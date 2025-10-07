const express = require("express")
const multer = require("multer")
const path = require("path")
const cors = require("cors")

const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.static("public"))

// Configurar motor de vistas y carpeta views
app.set("views", path.join(__dirname, "views"))
app.set("view engine", "html")

// Configuración de multer - memoria para la prueba
const storage = multer.memoryStorage()
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB límite
  },
})

// Ruta principal - servir el frontend desde views/
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"))
})

// Ruta de API EXACTA para la prueba - name="upfile" es crítico
app.post("/api/fileanalyse", upload.single("upfile"), (req, res) => {
  try {
    console.log("Request received - File:", req.file)
    console.log("Request body:", req.body)

    // Verificar que se subió un archivo
    if (!req.file) {
      return res.status(400).json({
        error: 'No file uploaded. Make sure the form field name is "upfile"',
      })
    }

    // Respuesta EXACTA requerida por la prueba
    const response = {
      name: req.file.originalname,
      type: req.file.mimetype,
      size: req.file.size,
    }

    console.log("Sending response:", response)

    // Enviar respuesta JSON con los tres campos requeridos
    res.json(response)
  } catch (error) {
    console.error("Error processing file:", error)
    res.status(500).json({
      error: "Internal server error",
    })
  }
})

// Ruta de salud del servidor
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "File upload server is running",
    timestamp: new Date().toISOString(),
  })
})

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`)
  console.log(`Asegúrate de que el campo del archivo tenga name="upfile"`)
})

module.exports = app
