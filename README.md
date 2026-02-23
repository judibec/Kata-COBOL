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

---

# 1. Motor de Migración

## 🔹 Entrada
Código COBOL en formato texto o mediante un archivo .txt o .cbl.

## 🔹 Salida
Código equivalente en lenguaje moderno:
- Python (implementado)

## 🔹 Reglas implementadas

1. Conversión IF
2. Conversión IF / ELSE
3. Conversión DISPLAY → print
4. Conversion MOVE → Asignacion de variable (a = 1)
5. Analizador de operadores logicos (AND, OR) y entender signos de comparacion (<,>,=)
6. Eliminación de keywords END-IF

## 🔹 Reporte generado

El motor retorna:

```json
{
  "convertedCode": "...",
  report :{
    "rulesApplied": [...],
    "warnings": [...],
    "errors": [...]
  }
}
```
# 2. Interfaz Web

