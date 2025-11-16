<template>
  <div>
    <!-- MenuComponent.vue
         Barra de navegación principal de la aplicación.
         - `navItems` define las rutas principales mostradas en la barra.
         - Puedes añadir más enlaces añadiendo objetos al array navItems.
    -->
    <nav class="navbar navbar-expand-lg navbar-light bg-light shadow-sm mb-4">
      <div class="container-fluid">
        <router-link class="navbar-brand fw-bold text-gradient" to="/departamentos">
          🏢 CRUD Dept
        </router-link>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavDropdown"
          aria-controls="navbarNavDropdown"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarNavDropdown">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            <li v-for="item in navItems" :key="item.path" class="nav-item">
              <router-link class="nav-link" :to="item.path" exact-active-class="active">
                {{ item.name }}
              </router-link>
            </li>

            <li class="nav-item dropdown">
              <a
                class="nav-link dropdown-toggle"
                href="#"
                id="navbarDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Oficios
              </a>
              <ul class="dropdown-menu" aria-labelledby="navbarDropdown">
                <li v-for="oficio in oficios" :key="oficio">
                  <router-link class="dropdown-item" :to="{ path: '/Home/' + oficio }">
                    {{ oficio }}
                  </router-link>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  </div>
</template>

<script>
export default {
    name: "MenuComponent",
  data() {
    return {
      // Elementos del menú principal (nombre y ruta)
      navItems: [
        { name: "Home", path: "/" },
        { name: "Create", path: "/create" },
        { name: "Update", path: "/update" }
      ],
      // Lista de oficios usada en el dropdown (vacía por defecto)
      oficios: [],
    };
  },
};
</script>

<style scoped>
.navbar {
  background: linear-gradient(90deg, #007bff, #6610f2);
}
.nav-link.active {
  font-weight: bold;
  color: #ffd700 !important;
}
.text-gradient {
  background: linear-gradient(90deg, #ff512f, #dd2476);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.dropdown-menu {
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
</style>
