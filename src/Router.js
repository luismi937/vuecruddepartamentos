import { createRouter, createWebHistory } from "vue-router";
import DepartamentosComponent from "./components/DepartamentosComponent.vue";
import CreateDepartamento from "./components/CreateDepartamento.vue";
import DetailsDepartamento from "./components/DetailsDepartamento.vue";
import UpdateDepartamento from "./components/UpdateDepartamento.vue";
import DeleteDepartamento from "./components/DeleteDepartamento.vue";

// Router.js - configuración de rutas de la aplicación
// Las rutas definen qué componente se monta según la URL.
// - Para rutas con parámetros (por ejemplo detalles) se usan ':param'.
// - Si añades nuevas vistas, regístralas aquí importando el componente
//   y agregando una entrada al array `routes`.
const routes = [
  // Redirige la raíz a la lista de departamentos
  { path: "/", redirect: "/departamentos" },

  // Listado de departamentos
  { path: "/departamentos", component: DepartamentosComponent },

  // Crear un nuevo departamento
  { path: "/create", component: CreateDepartamento },

  // Detalles de un departamento: recibe id, nombre y localidad como params
  { path: "/details/:id/:nombre/:localidad", component: DetailsDepartamento },

  // Actualizar departamento: se pasa el id como parámetro
  { path: "/update/:id", component: UpdateDepartamento },

  // Eliminar departamento: se pasa el id como parámetro
  { path: "/delete/:id", component: DeleteDepartamento }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
