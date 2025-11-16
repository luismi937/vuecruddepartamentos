<template>
    <div>
        <h1>Update</h1>
        <router-link to="/">Back to index</router-link>
        <form v-on:submit.prevent="updateDepartamento()" v-if="departamento != null">
            <label>ID</label>
            <input type="number" class="form-control" v-model="departamento.numero" disabled/>
             <label>Nombre</label>
            <input type="text" class="form-control" v-model="departamento.nombre"/>
             <label>Localidad</label>
            <input type="text" class="form-control" v-model="departamento.localidad"/>
            <button class="btn btn-info">
                Update
            </button>
        </form>
    </div>
</template>
<script>
import ServiceDepartamentos from '@/services/DepartamentoServices';
const service = new ServiceDepartamentos()
export default {
    name:"UpdateDepartamento",
    methods:{
            updateDepartamento(){
                // Llamada al servicio para actualizar el departamento
                service.updateDepartamento(this.departamento).then(() =>{
                    console.log("updated")
                    // Redirigimos a la vista de detalles. Asegurarse de incluir
                    // las barras '/' entre segmentos de la ruta.
                    this.$router.push(
                        "/details/" + this.departamento.numero +
                        "/" + this.departamento.nombre + 
                        "/" + this.departamento.localidad
                    )
                })
            }
    },
    mounted(){
        let id = this.$route.params.id;
        service.findDepartamento(id).then(result =>{
            this.departamento = result
        })

    },data(){
        return{
            departamento: null
        }
    }
}
</script>
<style>

</style>