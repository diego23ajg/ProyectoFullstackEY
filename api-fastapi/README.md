# Microservicio de Scraping de Listas de Riesgo - FastAPI

Este es un microservicio que permite hacer **scraping** en tres fuentes de listas de alto riesgo: **World Bank**, **OFAC** y **Offshore Leaks**. El servicio permite buscar entidades (como empresas) y comprobar si están en alguna de estas listas.

## Endpoints

1. **/scrape/worldbank**: Busca la entidad en la base de datos del World Bank.
2. **/scrape/ofac**: Busca la entidad en la base de datos de OFAC.
3. **/scrape/offshoreleaks**: Busca la entidad en la base de datos de Offshore Leaks.
4. **/fuentes**: Devuelve las fuentes de datos disponibles para la búsqueda.

## Requisitos

- **Python 3.7+**
- **FastAPI**: Para la creación de la API.
- **Selenium**: Para el web scraping.
- **webdriver-manager**: Para gestionar los controladores de Chrome automáticamente.

## Instalación

1. Clona este repositorio:
git clone <repositorio_url>
cd <nombre_del_repositorio>

2. Crea un entorno virtual:
python -m venv venv
venv\Scripts\activate # En Windows

3. Instala las dependencias:
pip install -r requirements.txt

## Uso

1. Levanta el servidor de FastAPI:
uvicorn main:app --reload
El servidor correrá en `http://127.0.0.1:8000`.

2. Accede a la documentación interactiva en:
http://127.0.0.1:8000/docs

## Endpoints Detallados

- **`/scrape/worldbank?entidad=nombreEntidad`**  
Busca en la base de datos del World Bank la entidad indicada.

- **`/scrape/ofac?entidad=nombreEntidad`**  
Busca en la base de datos de OFAC la entidad indicada.

- **`/scrape/offshoreleaks?entidad=nombreEntidad`**  
Busca en la base de datos de Offshore Leaks la entidad indicada.

- **`/fuentes`**  
Devuelve las fuentes disponibles para realizar las búsquedas.

## Manejo de Errores

Si algo falla, el servicio devolverá un error con un mensaje descriptivo y el código de estado HTTP correspondiente.

## Contribuciones

Si deseas contribuir al proyecto, puedes hacer un **pull request** o abrir un **issue**.
