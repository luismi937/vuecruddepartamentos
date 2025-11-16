<template>
  <div>
    <!-- DetailsDepartamento.vue
         Muestra los parámetros de la ruta que representan los detalles
         del departamento seleccionado (id, nombre y localidad).
    -->
    <h1>Details</h1>

    <router-link to="/">Back to list</router-link>

    <ul class="list-group">
      <li class="list-group-item">Id: {{ $route.params.id }}</li>

      <li class="list-group-item">Nombre: {{ $route.params.nombre }}</li>

      <li class="list-group-item">Localidad: {{ $route.params.localidad }}</li>
    </ul>
  </div>
</template>

<script>
export default {
  name: "DetailsDepartamento",
  // Este componente solo lee los params de la ruta. Si en el futuro necesitas
  // consultar la API para más campos, usa el id para realizar una petición
  // y mostrar datos completos.
};
</script>
