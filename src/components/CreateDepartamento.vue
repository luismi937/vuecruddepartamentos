<template>
  <div>
    <!-- CreateDepartamento.vue
         Componente para crear un nuevo departamento.
         - El formulario enlaza sus campos con `departamento` mediante v-model.
         - Al enviar se llama a insertDepartamento() que usa el servicio.
    -->
    <h3>Create</h3>

    <form v-on:submit.prevent="insertDepartamento()">
      <label>Id departamento</label>

      <input type="number" v-model="departamento.numero" class="form-control" />

      <label>Nombre</label>

      <input type="text" v-model="departamento.nombre" class="form-control" />

      <label>Localidad</label>

      <input
        type="text"
        v-model="departamento.localidad"
        class="form-control"
      />

      <button class="btn btn-info">Create</button>
    </form>

    <h4 style="color: red">{{ mensaje }}</h4>
  </div>
</template>

<script>
import ServiceDepartamentos from "../services/DepartamentoServices";

const service = new ServiceDepartamentos();

export default {
  name: "CreateDepartamento",

  methods: {
    // Inserta el departamento usando el servicio y redirige a la lista
    insertDepartamento() {
      service.insertDepartamento(this.departamento).then((result) => {
        // Mensaje simple para indicar el resultado; en producción podrías
        // mostrar notificaciones más amigables o validar errores.
        this.mensaje = "Insertado!! " + result;

        this.$router.push("/");
      });
    },
  },
  data() {
    return {
      // Estructura del departamento usada en el formulario
      departamento: {
        numero: 0,

        nombre: "",

        localidad: "",
      },
      mensaje: "",
    };
  },
};
</script>
