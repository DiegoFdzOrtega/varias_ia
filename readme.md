# 🤖 Multi-IA Orchestrator | Local LLM Parallel System

Este proyecto es una herramienta avanzada de generación de documentación técnica y código fuente en tiempo real. Utiliza una arquitectura de **orquestación multi-agente** ejecutando modelos de lenguaje (LLMs) de forma local, garantizando privacidad, velocidad y cero costes de API.

Desarrollado como proyecto intermodular para el ciclo de **Desarrollo de Aplicaciones Multiplataforma (DAM)**.

## 🚀 Características Clave

*   **Generación Paralela:** Ejecuta dos modelos de IA simultáneamente mediante `Promise.all` en JavaScript, reduciendo el tiempo de espera a la mitad.
*   **Modelos Especializados:** 
    *   **Redactor:** `qwen2.5:3b-instruct` para explicaciones teóricas claras.
    *   **Coder:** `qwen2.5-coder:7b` para implementación de código fuente robusto.
*   **Resaltado de Sintaxis:** Integración con `Prism.js` para una visualización de código profesional (estilo VS Code).
*   **Exportación Directa:** Capacidad de descargar los resultados en formato Markdown (`.md`) para su uso inmediato.
*   **Privacidad Total:** Todo el procesamiento ocurre en local a través de **Ollama**.

## 🛠️ Requisitos Técnicos

Para ejecutar este proyecto, es necesario disponer de:

1.  **Ollama** instalado (v0.1.48 o superior).
2.  **Modelos descargados:**
    ```bash
    ollama pull qwen2.5:3b-instruct
    ollama pull qwen2.5-coder:7b
    ```
3.  **Configuración de CORS:** Ollama debe permitir peticiones desde el navegador.

## 💻 Instalación y Uso

1.  **Cerrar cualquier instancia de Ollama** activa en segundo plano.
2.  **Iniciar Ollama con permisos de origen:**
    Abre una terminal (PowerShell) y ejecuta:
    ```powershell
    $env:OLLAMA_ORIGINS="*"; ollama serve
    ```
3.  **Abrir el proyecto:**
    Simplemente abre el archivo `index.html` en tu navegador preferido.
4.  **Generar:**
    Escribe un tema (ej: "Pilas y Colas"), selecciona el lenguaje y pulsa **EJECUTAR**.

## 🏗️ Arquitectura del Proyecto

El flujo de datos sigue el siguiente esquema:
1.  **Frontend (HTML5/CSS3/JS):** Captura los requerimientos del usuario.
2.  **Orquestador (app.js):** Construye los *prompts* específicos para cada rol (Profesor vs. Senior Dev).
3.  **Inferencia (Ollama API):** Los modelos procesan la petición utilizando la aceleración por hardware de la GPU (**NVIDIA RTX 4060 Ti**).
4.  **Post-procesado:** Sanitización de HTML y renderizado de sintaxis.

## 📂 Estructura de Archivos

*   `index.html`: Interfaz de usuario y estilos.
*   `app.js`: Lógica de conexión con la API de Ollama y gestión de asincronía.
*   `README.md`: Documentación del proyecto.

---
**Proyecto desarrollado por Diego - Estudiante de DAM**