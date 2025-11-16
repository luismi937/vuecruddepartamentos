<template>
  <div>
    <!--
      DepartamentosComponent.vue
      - Muestra la lista de departamentos obtenida desde el servicio.
      - Usa v-for para renderizar cada fila. La propiedad `status` indica
        si los datos ya se han cargado.
    -->
    <h1>Departamentos</h1>

    <img v-if="status == false" />

    <table v-else class="table table-bordered">
      <thead>
        <tr>
          <th>Id</th>

          <th>Nombre</th>

          <th>Localidad</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="dept in departamentos" :key="dept.numero">
          <!-- Usamos dept.numero como key para que Vue pueda seguir mejor cada fila -->
          <td>{{ dept.numero }}</td>

          <td>{{ dept.nombre }}</td>

          <td>{{ dept.localidad }}</td>
          <td>
            <router-link class="btn btn-warning" :to="'/details/' +dept.numero+'/' +dept.nombre+ '/' +dept.localidad">
              Details
            </router-link>

            <router-link class="btn btn-warning" :to="'/update/' +dept.numero">
              update
            </router-link>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import ServiceDepartamentos from "./../services/DepartamentoServices";

const service = new ServiceDepartamentos();

export default {
  name: "DepartamentosComponent",

  data() {
    return {
      departamentos: [],

      status: false,
    };
  },
  mounted() {
    service.getDepartamentos().then((result) => {
      this.departamentos = result;

      this.status = true;
    });
  },
};
</script>
