const { Builder, By, until } = require('selenium-webdriver');
const fs = require('fs');
const path = require('path');
const assert = require('assert');

// Función auxiliar para tomar capturas de pantalla automáticas
async function tomarCaptura(driver, nombreFoto) {
  const screenshot = await driver.takeScreenshot();
  const folderPath = path.join(__dirname, 'capturas');
  if (!fs.existsSync(folderPath)) fs.mkdirSync(folderPath, { recursive: true });
  fs.writeFileSync(path.join(folderPath, `${nombreFoto}.png`), screenshot, 'base64');
}

describe('Pruebas Automatizadas con Selenium - API Usuarios Frontend', function () {
  this.timeout(60000);
  let driver;

  before(async function () {
    // Selenium detectará y usará automáticamente tu versión de Chrome (v150)
    driver = await new Builder().forBrowser('chrome').build();
    await driver.manage().window().maximize();
  });

  after(async function () {
    if (driver) await driver.quit();
  });


  // HU-01: Consultar Usuarios 
  // ----------------------------------------------------
  it('HU01 - Consultar Usuarios: Carga de lista inicial (Camino Feliz)', async function () {
    await driver.get('http://localhost:3000');
    
    // Esperar a que la tabla de usuarios sea visible
    const tabla = await driver.findElement(By.id('tabla-usuarios'));
    assert.ok(await tabla.isDisplayed());

    await tomarCaptura(driver, 'HU01_Consultar_CaminoFeliz');
  });

  // ----------------------------------------------------
  // HU-02: Crear Usuario 
  // ----------------------------------------------------
  it('HU02 - Crear Usuario: Registrar datos válidos (Camino Feliz)', async function () {
    await driver.get('http://localhost:3000');

    await driver.findElement(By.id('nombre')).sendKeys('Carlos Gómez');
    await driver.findElement(By.id('email')).sendKeys('carlos@test.com');
    await driver.findElement(By.id('btn-guardar')).click();

    // Pausa breve para permitir la actualización del DOM
    await driver.sleep(1000);

    await tomarCaptura(driver, 'HU02_Crear_CaminoFeliz');
  });

  // ----------------------------------------------------
  // HU-03: Crear Usuario (Create - Prueba Negativa)
  // ----------------------------------------------------
  it('HU03 - Crear Usuario: Intento de envío con campos vacíos (Prueba Negativa)', async function () {
    await driver.get('http://localhost:3000');

    // Intentar guardar sin llenar nombre ni email
    await driver.findElement(By.id('btn-guardar')).click();

    await tomarCaptura(driver, 'HU03_Crear_PruebaNegativa');
  });

  // ----------------------------------------------------
  // HU-04: Editar Usuario (Update - Prueba de Límites)
  // ----------------------------------------------------
  it('HU04 - Actualizar Usuario: Nombre en el límite máximo de caracteres (Prueba de Límites)', async function () {
    await driver.get('http://localhost:3000');

    // Cargar formulario con datos largos para probar límites
    const textoLimite = 'A'.repeat(100);
    
    await driver.findElement(By.id('nombre')).clear();
    await driver.findElement(By.id('nombre')).sendKeys(textoLimite);
    await driver.findElement(By.id('email')).clear();
    await driver.findElement(By.id('email')).sendKeys('limite@test.com');
    await driver.findElement(By.id('btn-guardar')).click();

    await driver.sleep(1000);
    await tomarCaptura(driver, 'HU04_Actualizar_PruebaLimites');
  });

  // ----------------------------------------------------
  // HU-05: Eliminar Usuario 
  // ----------------------------------------------------
  it('HU05 - Eliminar Usuario: Remover elemento de la lista (Camino Feliz)', async function () {
    await driver.get('http://localhost:3000');

    // Buscar y presionar el primer botón de eliminar si existe
    const botonesEliminar = await driver.findElements(By.css('.btn-eliminar'));
    if (botonesEliminar.length > 0) {
      await botonesEliminar[0].click();
    }

    await driver.sleep(1000);
    await tomarCaptura(driver, 'HU05_Eliminar_CaminoFeliz');
  });
});