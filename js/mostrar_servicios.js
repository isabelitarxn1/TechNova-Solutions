"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.querySelector(".lista-servicios");

  // Try to get the services from localStorage
  let servicios = JSON.parse(localStorage.getItem("servicios"));

  if (!servicios || servicios.length === 0) {
    servicios = [
      {
        nombre_servicio: "Desarrollo Web",
        precio: "$200 USD",
        estado: "Activo",
        imagen: "Imagenes/desarrollo-web.png",
        detalle: "Paginas/DetalleDesarollo.html",
      },
      {
        nombre_servicio: "Mantenimiento de Sistemas",
        precio: "$250 USD",
        estado: "Activo",
        imagen: "Imagenes/mantenimiento-de-sistemas.png",
        detalle: "Paginas/DetalleMantenimiento.html",
      },
      {
        nombre_servicio: "Consultoría Tecnológica",
        precio: "$200 USD",
        estado: "Inactivo",
        imagen: "Imagenes/consultoria-tecnologica.png",
        detalle: "Paginas/DetalleConsultoria.html",
      },

      {
        nombre_servicio: "Hosting en la nube",
        precio: "$350 USD",
        estado: "Inactivo",
        imagen: "Imagenes/hosting-en-la-nube.png",
        detalle: "Paginas/DetalleHosting.html",
      },

      {
        nombre_servicio: "Seguridad informatica",
        precio: "$350 USD",
        estado: "Inactivo",
        imagen: "Imagenes/seguridad-informatica.png",
        detalle: "Paginas/DetalleSeguridad.html",
      },

      {
        nombre_servicio: "Soporte Técnico",
        precio: "$350 USD",
        estado: "Inactivo",
        imagen: "Imagenes/soporte-tecnico.png",
        detalle: "Paginas/DetalleSoporte.html",
      },

      {
        nombre_servicio: "Capacitacion IT",
        precio: "$350 USD",
        estado: "Inactivo",
        imagen: "Imagenes/soporte-tecnico.png",
        detalle: "Paginas/DetalleCapacitacion.html",
      },

      {
        nombre_servicio: "Integración de APIs",
        precio: "$350 USD",
        estado: "Inactivo",
        imagen: "Imagenes/integracion-apis.png",
        detalle: "Paginas/DetalleIntegracion.html",
      },

      {
        nombre_servicio: "Migración de Datos",
        precio: "$400 USD",
        estado: "Inactivo",
        imagen: "Imagenes/migracion-datos.png",
        detalle: "Paginas/DetalleMigracion.html",
      },
    ];
    localStorage.setItem("servicios", JSON.stringify(servicios));
  }

  // If there’s nothing stored, use defaults

  // Clear previous content
  contenedor.innerHTML = "";

  // Build cards dynamically
  servicios.forEach((servicio) => {
    const col = document.createElement("div");
    col.classList.add("col");
    col.innerHTML = `
      <div class="card h-100 shadow-sm">
      <a href="${
        servicio.detalle || "Paginas/en-desarrollo.html"
      } " class="text-decoration-none text-dark">
        <img src="${
          servicio.imagen || "Imagenes/mantenimiento-de-sistemas.png"
        }" class="img-fluid" alt="${servicio.nombre_servicio}">
        <div class="card-body">
          <h5 class="card-title">${servicio.nombre_servicio}</h5>
          <p class="card-text">Desde ${servicio.precio}</p>
          
        </div>
      </div>
    `;

    contenedor.appendChild(col);
  });
});
