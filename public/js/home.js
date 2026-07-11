/**
 *
 * Se crea clase para home
 *
 * @author Alexander Aceves <hola@aaceves.com>
 * @version 1.0.0
 * 
*/
class Home {

  constructor() {

    var owlCarousel;

    this.categorias();

    this.promociones();

    this.productosMasNuevos();

    this.productosMasVendidos();

    this.homeEventos();
  }


  async homeEventos() {


    $('#categoriasOptions').change(async function () {

      $('#departamentosOptions').html(`<option value="">--- selecciona una opción --- </option>`);

      var categoria = $('#categoriasOptions').val();
      var departamentos = await axios(`${URL_API}/departamentos?categoria=${categoria}`);

      departamentos.data.rows.forEach(departamento => {
        $('#departamentosOptions').append(`<option value="${departamento.id}">${departamento.nombre}</option>`);
      })

    });

    // $('#promociones').owlCarousel({
    //   autoplay: false,
    //   loop: true,
    //   margin: 30,
    //   dots: false,
    //   nav: true,
    //   navText: [
    //     "<i class='fa fa-angle-left'></i>",
    //     "<i class='fa fa-angle-right'></i>"
    //   ],
    //   responsive: {
    //     0: { items: 1 },
    //     479: { items: 2 },
    //     768: { items: 3 },
    //     991: { items: 4 },
    //     1024: { items: 5 },
    //     1280: { items: 6 }
    //   }
    // });

  }

  async categorias() {

    var categorias = await axios(`${URL_API}/categorias`);

    categorias.data.rows.forEach(categoria => {
      $('#categoriasOptions').append(`<option value="${categoria.id}">${categoria.nombre}</option>`);
    })

  }

  async productosMasNuevos() {

    var productosMasNuevos = await axios(`${URL_API}/productos/mas-nuevos`);

    productosMasNuevos.data.rows.forEach(producto => {

      var avisoStock = '';
      if (producto.existencia <= 0) {
        avisoStock = `<div class="alert alert-warning" role="alert" style="padding: 4px;margin-bottom: 5px;">Envianos un <a href="https://wa.me/523316581650?text=Quiero%20comprobar%20la%20existencia%20del%20producto%20${producto.clave}" target="_blank">WhatsApp</a>, para comprobar la existencia del producto</div>`;
      } else {
        avisoStock = `<div class="alert alert-success" role="alert" style="padding: 4px;margin-bottom: 5px;">Articulo disponible. ¿Tienes dudas sobre el producto? Envianos un <a href="https://wa.me/523316581650?text=Tengo%20dudas%20sobre%20ek%20producto%20${producto.clave}" target="_blank">WhatsApp</a></div>`
      }

      var html = `<div class="col-md-3 col-sm-6">
                      <div class="thumbnail no-border no-padding">
                          <div class="media media_productos"><img src="data:image/png;base64,${producto.imagenes[0].ima_imagen || ''}" alt=""/></div>
                          <div class="caption text-center">
                              <h4 class="caption-title"><a href="/producto/${producto.id}">${producto.descripcion}</a></h4>
                              <div class="price"><ins>$${numberFormat(producto.precio)}</ins></div>
                              <div>${avisoStock}</div>
                              <div class="buttons"><a onclick="productoCarrito(${producto.id})" class="btn btn-theme btn-theme-transparent btn-icon-left" href="javascript:;"><i class="fa fa-shopping-cart"></i>Agregar al carrito</a></div>
                              <div class="notifiacion-carrito-${producto.id}"></div>
                          </div>
                      </div>
                  </div>`

      $('#loMasNuevoTab .row').append(html);

    });

  }

  async productosMasVendidos() {

    var productosMasVendidos = await axios(`${URL_API}/productos/mas-vendidos`);

    productosMasVendidos.data.rows.forEach(producto => {

      var avisoStock = '';
      if (producto.existencia <= 0) {
        avisoStock = `<div class="alert alert-warning" role="alert" style="padding: 4px;margin-bottom: 5px;">Envianos un <a href="https://wa.me/523316581650?text=Quiero%20comprobar%20la%20existencia%20del%20producto%20${producto.clave}" target="_blank">WhatsApp</a>, para comprobar la existencia del producto</div>`;
      } else {
        avisoStock = `<div class="alert alert-success" role="alert" style="padding: 4px;margin-bottom: 5px;">Articulo disponible. ¿Tienes dudas sobre el producto? Envianos un <a href="https://wa.me/523316581650?text=Tengo%20dudas%20sobre%20ek%20producto%20${producto.clave}" target="_blank">WhatsApp</a></div>`
      }

      var html = `<div class="col-md-3 col-sm-6">
                      <div class="thumbnail no-border no-padding">
                          <div class="media media_productos"><img src="data:image/png;base64,${producto.imagenes[0].ima_imagen || ''}" alt=""/></div>
                          <div class="caption text-center">
                              <h4 class="caption-title"><a href="/producto/${producto.id}">${producto.descripcion}</a></h4>
                              <div class="price"><ins>$${numberFormat(producto.precio)}</ins></div>
                              <div>${avisoStock}</div>
                              <div class="buttons"><a onclick="productoCarrito(${producto.id})" class="btn btn-theme btn-theme-transparent btn-icon-left" href="javascript:;"><i class="fa fa-shopping-cart"></i>Agregar al carrito</a></div>
                              <div class="notifiacion-carrito-${producto.id}"></div>
                          </div>
                      </div>
                  </div>`

      $('#loMasVendidoTab .row').append(html);

    });
  }

  async promociones() {

    var promociones = await axios(`${URL_API}/promociones`);

    promociones.data.rows.forEach((producto, index) => {

      console.log(producto);

      var avisoStock = '';
      // if (producto.existencia <= 0) {
      //   avisoStock = `<div class="alert alert-warning" role="alert" style="padding: 4px;margin-bottom: 5px;">Envianos un <a href="https://wa.me/523316581650?text=Quiero%20comprobar%20la%20existencia%20del%20producto%20${producto.clave}" target="_blank">WhatsApp</a>, para comprobar la existencia del producto</div>`;
      // } else {
      //   avisoStock = `<div class="alert alert-success" role="alert" style="padding: 4px;margin-bottom: 5px;">Articulo disponible. ¿Tienes dudas sobre el producto? Envianos un <a href="https://wa.me/523316581650?text=Tengo%20dudas%20sobre%20ek%20producto%20${producto.clave}" target="_blank">WhatsApp</a></div>`
      // }

      var porcentajeDescuento = parseFloat((producto.pro_precio * producto.promocion.prom_descuento) / 100);
      var precioConDescuento = parseFloat(producto.pro_precio - porcentajeDescuento);

      var imagenProducto = producto.imagenes && producto.imagenes[0] && producto.imagenes[0].ima_imagen ? `data:image/png;base64,${producto.imagenes[0].ima_imagen}` :   '/img/producto-no-encontrado.jpg';

      var html = `
        <div>
              <div class="thumbnail no-border no-padding">
                  <div class="media media_productos"><img src="${imagenProducto}" alt=""/></div>
                  <div class="caption text-center">
                      <h4 class="caption-title"><a href="/producto/${producto.pro_id}">${producto.pro_descripcion}</a></h4>
                      <div class="price"><ins>$${numberFormat(precioConDescuento)}</ins> <del>$${numberFormat(producto.pro_precio)}</del></div>
                      <div>${avisoStock}</div>
                      <div class="buttons"><a onclick="productoCarrito(${producto.pro_id})" class="btn btn-theme btn-theme-transparent btn-icon-left" href="javascript:;"><i class="fa fa-shopping-cart"></i>Agregar al carrito</a></div>
                      <div class="notifiacion-carrito-${producto.pro_id}"></div>
                  </div>
              </div>
        </div>
      `;

      $('#promociones').append(html);

    });


    $('#promociones').owlCarousel({
      autoplay: false,
      loop: true,
      margin: 30,
      dots: false,
      nav: true,
      navText: [
        "<i class='fa fa-angle-left'></i>",
        "<i class='fa fa-angle-right'></i>"
      ],
      responsive: {
        0: { items: 1 },
        479: { items: 2 },
        768: { items: 3 },
        991: { items: 4 },
        1024: { items: 5 },
      }
    });
    

  }

}