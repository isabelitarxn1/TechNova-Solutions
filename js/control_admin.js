"use strict";

const form = document.getElementById("form_servicios");
const form_editar = document.getElementById("form_editar");
const tableBody = document.getElementById("tabla_servicios");
const botonDescarga = document.querySelector(".btn-descarga");

let servicios = [];

//Consultar Servicios
function mostrar_servicios() {
  const informacionServicios = localStorage.getItem("servicios");
  servicios = JSON.parse(informacionServicios);

  if (informacionServicios) {
    servicios = JSON.parse(informacionServicios);
  } else {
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
    guardarCache();
  }

  tableBody.innerHTML = "";
  const cabecera = `<thead class="table-light">
            <tr>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          </tbody>`;
  tableBody.innerHTML += cabecera;
  servicios.forEach((servicio, index) => {
    const row = `<tr>
          <td>${servicio.nombre_servicio}</td>
          <td>${servicio.precio}</td>
          <td>${servicio.estado}</td>
          <td>
            <button type="button" class="btn btn-sm btn-light" onclick="formEditarServicio(${index})"><img src="Imagenes/lapiz_naranja.png" class="float-start">Editar</button>
            <button type="button" class="btn btn-sm btn-light" onclick="eliminarServicio(${index})"><img src="Imagenes/eliminar.png" class="float-start">Eliminar</button>
          </td>
        </tr>`;
    tableBody.innerHTML += row;
  });
}

mostrar_servicios();

// Editar Servicio
function formEditarServicio(index) {
  const servicio = servicios[index];

  tableBody.innerHTML = "";
  const form = `<form id="userForm">
      <thead class="table-light">
            <tr>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
          <tr>
          <input type="hidden" id="userId">
          <td>
          <input type="text" id="nombre" placeholder="${servicio.nombre_servicio}" required></td>
          <td>
    <input type="text" id="precio" placeholder="${servicio.precio}" required></td>
    <td>
    <input type="text" id="estado" placeholder="${servicio.estado}" required></td>
    <td>
    <button type="button" onclick="editarServicio(${index})">Guardar</button>
    <button type="button" onclick="mostrar_servicios()">Cancelar</button>
    </td>
        </tr>
        </tbody>
        </form>`;
  tableBody.innerHTML += form;
}

function editarServicio(index) {
  servicios[index].nombre_servicio = document.getElementById("nombre").value;
  servicios[index].precio = document.getElementById("precio").value;
  servicios[index].estado = document.getElementById("estado").value;
  guardarCache();
  alert("Servicio Editado Exitosamente");
  mostrar_servicios();
}

// Eliminar Servicio
window.eliminarServicio = function (index) {
  servicios.splice(index, 1);
  guardarCache();
  alert("Servicio Eliminado Exitosamente");
  mostrar_servicios();
};

// Adicionar Servicio
function formAdicionarServicio() {
  tableBody.innerHTML = "";
  const form = `<form id="userForm">
      <thead class="table-light">
      <tbody>
            <tr>
              <td><label for="nombre_servicio">Nombre Servicio:</label>
              <input type="text" id="nombre_servicio" name="nombre_servicio" required></td>
            </tr>
            <tr>
              <td><label for="precio_servicio">Precio Servicio:</label>
              <input type="text" id="precio_servicio" name="precio_servicio" required></td>
            </tr>
            <tr>
              <td><label for="estado_servicio">Estado Servicio:</label>
              <input type="text" id="estado_servicio" name="estado_servicio" required></td>
            </tr>
    <tr>
    <td>
    <button type="button" onclick="adicionarServicio()">Guardar</button>
    <button type="button" onclick="mostrar_servicios()">Cancelar</button>
    </td>
        </tr>
        </tbody>
        </form>`;
  tableBody.innerHTML += form;
}

function adicionarServicio() {
  let nombre_nuevo_servicio;
  let precio_nuevo_servicio;
  let estado_nuevo_servicio;

  if (
    document.getElementById("nombre_servicio").value != "" &&
    document.getElementById("precio_servicio").value != "" &&
    document.getElementById("estado_servicio").value != ""
  ) {
    nombre_nuevo_servicio = document.getElementById("nombre_servicio").value;
    precio_nuevo_servicio = document.getElementById("precio_servicio").value;
    estado_nuevo_servicio = document.getElementById("estado_servicio").value;
  } else {
    alert("Campo No puede estar vacio");
    document.getElementById("nombre_servicio").value = "";
    document.getElementById("precio_servicio").value = "";
    document.getElementById("estado_servicio").value = "";
  }

  if (
    nombre_nuevo_servicio != "" &&
    precio_nuevo_servicio != "" &&
    estado_nuevo_servicio != ""
  ) {
    servicios.push({
      nombre_servicio: nombre_nuevo_servicio,
      precio: precio_nuevo_servicio,
      estado: estado_nuevo_servicio,
    });
    alert("Se Crea Nuevo Servicio Exitosamente");
  }
  guardarCache();
  mostrar_servicios();
}

function guardarCache() {
  localStorage.setItem("servicios", JSON.stringify(servicios));
}

async function descargarExcel() {
  const servicios = JSON.parse(localStorage.getItem("servicios")) || [];

  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Servicios");

  // Headers with style
  worksheet.addRow(["Nombre del Servicio", "Precio (USD)", "Estado"]);

  const headerRow = worksheet.getRow(1);
  headerRow.font = { bold: true, color: { argb: "000000" }, size: 12 };
  headerRow.alignment = { horizontal: "center" };
  headerRow.eachCell((cell) => {
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FFD966" }, // light yellow
    };
  });

  // Data rows
  servicios.forEach((s) =>
    worksheet.addRow([s.nombre_servicio, s.precio, s.estado])
  );

  // Adjust column widths
  worksheet.columns = [{ width: 30 }, { width: 15 }, { width: 12 }];

  // Create and download Excel file
  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "Base de datos.xlsx";
  a.click();
  URL.revokeObjectURL(url);
}

botonDescarga.addEventListener("click", descargarExcel);
