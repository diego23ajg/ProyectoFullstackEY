# Microservicio FastAPI con Selenium - World Bank, OFAC y Offshore Leaks

from fastapi import FastAPI, Query
from fastapi.responses import JSONResponse
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.chrome.service import Service as ChromeService
from selenium.webdriver.chrome.options import Options
from webdriver_manager.chrome import ChromeDriverManager
import time


app = FastAPI(title="Microservicio de Scraping Listas de Riesgo", version="1.0")

# Configuración común del navegador
def iniciar_navegador():
    opciones = Options()
    #opciones.add_argument("--headless")
    opciones.add_argument("--no-sandbox")
    opciones.add_argument("--disable-dev-shm-usage")
    opciones.add_argument("--disable-extensions")
    #opciones.add_argument("--remote-debugging-port=9222")
    return webdriver.Chrome(service=ChromeService(ChromeDriverManager().install()), options=opciones)

# --- WORLD BANK ---
@app.get("/scrape/worldbank", summary="Buscar entidad en World Bank")
def scrape_world_bank(entidad: str = Query(..., description="Nombre de la entidad a buscar")):
    try:
        navegador = iniciar_navegador()
        navegador.get("https://projects.worldbank.org/en/projects-operations/procurement/debarred-firms")
        time.sleep(5)  

        
        search_box = navegador.find_element(By.ID, "category")
        search_box.clear()  
        search_box.send_keys(entidad) 
        time.sleep(5) 

        resultados = []
        filas = navegador.find_elements(By.CSS_SELECTOR, "table tbody tr")

        for fila in filas:
            columnas = fila.find_elements(By.TAG_NAME, "td")
            
            
            if len(columnas) < 6:
                continue
            
            
            nombre_empresa = columnas[0].text.strip() if columnas[0].text.strip() != "" else "No disponible"
            
            
            info_adicional = columnas[1].text.strip() if columnas[1].text.strip() != "" else ""
            razon_social_completa = f"{nombre_empresa} {info_adicional}" if info_adicional else nombre_empresa
            
            
            direccion = columnas[2].text.strip()
            if direccion: 
                direccion = ' '.join([palabra.capitalize() for palabra in direccion.split()])
            else:
                direccion = "No disponible"

            pais = columnas[3].text.strip() if columnas[3].text.strip() != "" else "No disponible"

        
            desde = columnas[4].text.strip() if columnas[4].text.strip() != "" else "No disponible"
            
            
            hasta = columnas[5].text.strip() if columnas[5].text.strip() != "" else "No disponible"
            if hasta in ["Permanent", "Ongoing"]:
                hasta = hasta.capitalize()  

            
            motivo = columnas[6].text.strip() if len(columnas) > 6 and columnas[6].text.strip() != "" else "No disponible"

            
            if entidad.lower() in razon_social_completa.lower():
                resultados.append({
                    "Razon Social": razon_social_completa,
                    "Direccion": direccion,
                    "Pais": pais,
                    "Desde": desde,
                    "Hasta": hasta,
                    "Motivo": motivo
                })

        navegador.quit()

        return {"fuente": "World Bank", "total_resultados": len(resultados), "coincidencias": resultados}

    except Exception as e:
        return JSONResponse(status_code=500, content={"error": f"Error inesperado en World Bank: {str(e)}"})

    finally:
        try:
            navegador.quit()
        except:
            pass




# --- OFAC ---
@app.get("/scrape/ofac", summary="Buscar entidad en OFAC")
def scrape_ofac(entidad: str = Query(..., description="Nombre de la entidad a buscar")):
    navegador = None
    try:
        navegador = iniciar_navegador()
        navegador.get("https://sanctionssearch.ofac.treas.gov/")

        time.sleep(3)

      
        campo_busqueda = navegador.find_element(By.ID, "ctl00_MainContent_txtLastName")
        campo_busqueda.clear()
        campo_busqueda.send_keys(entidad)

       
        boton_buscar = navegador.find_element(By.ID, "ctl00_MainContent_btnSearch")
        boton_buscar.click()

       
        time.sleep(5) 

       
        filas = navegador.find_elements(By.CSS_SELECTOR, "#gvSearchResults tr")

        resultados = []
        for fila in filas:
            columnas = fila.find_elements(By.TAG_NAME, "td")
            
           
            razon_social = columnas[0].text.strip() if len(columnas) > 0 and columnas[0].text.strip() else "No disponible"
            direccion = columnas[1].text.strip() if len(columnas) > 1 and columnas[1].text.strip() else "No disponible"
            tipo = columnas[2].text.strip() if len(columnas) > 2 and columnas[2].text.strip() else "No disponible"
            programa = columnas[3].text.strip() if len(columnas) > 3 and columnas[3].text.strip() else "No disponible"
            lista = columnas[4].text.strip() if len(columnas) > 4 and columnas[4].text.strip() else "No disponible"
            score = columnas[5].text.strip() if len(columnas) > 5 and columnas[5].text.strip() else "No disponible"

            
            resultados.append({
                "Razon Social": razon_social,
                "Direccion": direccion,
                "Tipo": tipo,
                "Programa": programa,
                "Lista": lista,
                "Score": score
            })

        return {"fuente": "OFAC", "total_resultados": len(resultados), "coincidencias": resultados}

    except Exception as e:
        return JSONResponse(status_code=500, content={"error": f"Error inesperado en OFAC: {str(e)}"})

    finally:
        if navegador:
            navegador.quit()


# --- OFFSHORE LEAKS ---
@app.get("/scrape/offshoreleaks", summary="Buscar entidad en Offshore Leaks")
def scrape_offshoreleaks(entidad: str = Query(..., description="Nombre de la entidad a buscar")):
    try:
        navegador = iniciar_navegador()
        navegador.get("https://offshoreleaks.icij.org/")

        
        checkbox = WebDriverWait(navegador, 20).until(
            EC.element_to_be_clickable((By.ID, "accept"))
        )
        checkbox.click()
        time.sleep(2)

        boton_submit = navegador.find_element(By.CSS_SELECTOR, "button[type='submit']")
        if boton_submit.is_enabled():
            boton_submit.click()
        else:
            checkbox.send_keys(Keys.ENTER)
            time.sleep(2)
            navegador.execute_script("""document.querySelector('form').submit();""")
        
        time.sleep(2)

        WebDriverWait(navegador, 10).until(
            EC.invisibility_of_element_located((By.CLASS_NAME, "modal-content"))
        )

       
        campo_busqueda = WebDriverWait(navegador, 10).until(
            EC.presence_of_element_located((By.NAME, "q"))
        )
        campo_busqueda.send_keys(entidad)
        campo_busqueda.submit()

        
        WebDriverWait(navegador, 15).until(
            EC.presence_of_element_located((By.CSS_SELECTOR, "table.search__results__table tbody tr"))
        )

        time.sleep(3)  

        
        resultados = []
        filas = navegador.find_elements(By.CSS_SELECTOR, "table.search__results__table tbody tr")

        for fila in filas:
            columnas = fila.find_elements(By.TAG_NAME, "td")
            if len(columnas) < 4:
                continue  

            razon_social = columnas[0].text.strip()
            jurisdiccion = columnas[1].text.strip()
            pais = columnas[2].text.strip()
            fuente = columnas[3].text.strip()

            resultados.append({
                "Razon Social": razon_social,
                "Jurisdiccion": jurisdiccion,
                "Pais Vinculado": pais,
                "Fuente": fuente
            })

        navegador.quit()

        return {"fuente": "Offshore Leaks", "total_resultados": len(resultados), "coincidencias": resultados}

    except Exception as e:
        return JSONResponse(status_code=500, content={"error": f"Error inesperado en Offshore Leaks: {str(e)}"})

    finally:
        try:
            navegador.quit()
        except:
            pass


@app.get("/fuentes", summary="Listar fuentes disponibles")
def listar_fuentes():
    return {"fuentes": ["World Bank", "OFAC", "Offshore Leaks"]}

