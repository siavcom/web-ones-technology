// plugins/01.clonar-sesion.client.js
export default defineNuxtPlugin(() => {
  // Si esta pestaña es nueva (sessionStorage vacío) y existe una copia temporal:
  const copiaTemporal = localStorage.getItem('__clon_pinia_temp__')

  if (copiaTemporal) {
    const datos = JSON.parse(copiaTemporal)

    // 1. Restaura cada clave en el sessionStorage de la nueva pestaña
    Object.keys(datos).forEach((clave) => {

      if (clave.startsWith('shareSession')) {
        datos[clave] = 2
      } else
        sessionStorage.setItem(clave, datos[clave])
    })

    // 2. Borra la copia de localStorage para mantener la seguridad de sessionStorage
    //localStorage.removeItem('__clon_pinia_temp__')
  }
})