import axios from "axios";
import Global from "../Global";

// Servicio para gestionar las llamadas a la API de Departamentos
// Cada método devuelve una Promise para poder encadenar .then desde
// los componentes Vue. Si la API devuelve errores, considera añadir
// manejo de errores (.catch) donde se usa el servicio.
export default class ServiceDepartamentos {
  // Obtiene la lista completa de departamentos
  getDepartamentos() {
    return new Promise(function (resolve) {
      let request = "api/departamentos";
      let url = Global.urlDepartamentos + request;
      axios.get(url).then((response) => {
        // response.data contiene el array de departamentos devuelto por la API
        console.log("Leyendo departamentos");
        resolve(response.data);
      });
    });
  }

  // Inserta un nuevo departamento. 'departamento' debe ser un objeto
  // con las propiedades esperadas por la API (por ejemplo numero, nombre, localidad)
  insertDepartamento(departamento) {
    return new Promise(function (resolve) {
      let request = "api/departamentos";
      let url = Global.urlDepartamentos + request;
      axios.post(url, departamento).then((response) => {
        // Resolve con la respuesta completa; el componente decide qué mostrar
        resolve(response);
      });
    });
  }

  // Busca un departamento por id y devuelve el objeto departamento
  findDepartamento(idDepartamento) {
    return new Promise(function (resolve) {
      let request = "api/departamentos/" + idDepartamento;
      let url = Global.urlDepartamentos + request;
      let departamento = {};
      axios.get(url).then((response) => {
        console.log("Find departamento");
        departamento = response.data;
        resolve(departamento);
      });
    });
  }

  // Actualiza un departamento. La API debe aceptar PUT con el objeto departamento
  // y devolver un resultado que el componente pueda usar para confirmar la operación.
  updateDepartamento(departamento) {
    return new Promise(function (resolve) {
      let request = "api/departamentos";
      let url = Global.urlDepartamentos + request;
      axios.put(url, departamento).then((response) => {
        // Antes había resolve.apply(response) (incorrecto). Se corrige a resolve(response)
        resolve(response);
      });
    });
  }

}