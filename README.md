# KATA MIGRACION CODIGO COBOL A TECNOLOGIAS MODERNAS

Motor básico de migración que transforma código legacy (COBOL) hacia un lenguaje moderno (Python), incluyendo reglas aplicadas y reporte de advertencias.

---

# Objetivo

Diseñar e implementar una solución fullstack que permita:

- Ingresar código legacy
- Seleccionar lenguaje destino
- Ejecutar reglas de migración
- Visualizar código transformado
- Generar reporte de reglas aplicadas y warnings
- Desplegar la solución en arquitectura Cloud (AWS)

# Demo funcional

Ingresando al siguiente link https://d3jm8dgb0yq6db.cloudfront.net pueden encontar la demo funcional desplegada en un Cloud Front de AWS

---

# 1. Motor de Migración

## 🔹 Entrada
Código COBOL en formato texto o mediante un archivo .txt o .cbl.

## 🔹 Salida
Código equivalente en lenguaje moderno:
- Python (implementado)

## 🔹 Reglas implementadas

1. Conversión IF (IF_CONVERSION)
2. Conversión IF / ELSE (IF_ELSE_CONVERSION)
3. Conversión DISPLAY → print (DISPLAY_TO_PRINT)
4. Conversion MOVE → Asignacion de variable (a = 1) (MOVE_TO_ASSIGNMENT)
5. Analizador de operadores logicos (AND, OR) y entender signos de comparacion (<,>,=) (LOGICAL_OPERATOR_CONVERSION )
6. Conversion de funciones (PERFORM_TO_FUNCTION_CALL)

## 🔹 Reporte generado

El motor retorna:

```json
{
  "convertedCode": "...",
  "report" :{
    "rulesApplied": [...],
    "warnings": [...],
    "errors": [...]
  }
}
```
# 2. Interfaz Web

El frontend se desarrollo en React + TypeScript

## Funcionalidades:
* Editor para ingresar codigo legacy
* Posibilidad de subir archivo cobol
* Selector de lenguaje destino
* Boton de ejecucion
* Panel de resultado
* Panel de reportes (reglas + warnings + errores)

# 3. Backend

El Backend de desarrollo en Python - FastApi

## Funcionalidades:
* Exponer los endpoints `/migrate` y `/migrate/file`
* Validar la entrada con pydantic
* Ejecutar motor de reglas basico
* Generar respuesta estructurada revisando sintaxis
* Manejo de errores

# 4. Arquitectura solucion
## Arquitectura Logica

Frontend (React) -> API (FastAPI) -> Migration Engine -> Transformers + Grammar Rules -> Reporte + Código Transformado

# 5. Arquitectura Cloud (AWS)

## Componentes Usados 
* CloudFront -> CDN para frontend
* S3 -> Almacenar archivos estaticos React
* ALB (Application Load Balancer) -> Recibir peticiones y exponer backend
* ECS (Fargate) -> Contenedor backend
* ECR -> Almacerar imagen de docker

<img width="626" height="353" alt="image" src="https://github.com/user-attachments/assets/6d44349b-fb23-4eb1-a11d-7ccca9001f04" />

# 6. Seguridad

* Control para no ejecucion de codigo malicioso
* Validacion del tipo de archivo y control del tamaño
* Validacion del API mediante APIKEY

# 7. Ejecutar localmente

## Backend

```
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app/main.py
```
## Frontend

```
cd frontend/kata-frontend
npm install
npm start
```

# 8. Mejoras Futuras

* Soporte de mas lenguajes destino
* Mejorar motor basado en AST
* Integrar con LLM para sugerencias avanzadas
* Autenticar con login o Cognito
* Persistencia de los datos
* Analizar dependencias entre programas.

# AUTOR

Juan Diego Becerra Peña

Desarrollador Full Stack
