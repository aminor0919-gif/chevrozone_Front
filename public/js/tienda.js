/**
 *
 * Se crea clase para Tienda
 *
 * @author Alexander Aceves <hola@aaceves.com>
 * @version 1.0.0
 * 
*/
class Tienda {

  constructor() {
  }

  async tiendaEventos() {

    Tienda.productos();
    this.categorias();

    $('#muestraMas').click(function () {

      var skipInput = parseInt($('#skip').val());

      Tienda.productos(skipInput, 12)

      $('#skip').val(skipInput + 12);
    });

    $('#vistaLista').click(function () {

      localStorage.setItem('viewProductos', 'list');;

      $('.contiene_productos .row#contieneProductosGrid').html('');

      var productos = JSON.parse(localStorage.getItem('productos'));

      productos.forEach(producto => {

        var imagen = (producto.imagenes.length > 0) ? `data:image/png;base64,${producto.imagenes[0].ima_imagen}` : '/img/producto-no-encontrado.jpg';

        var avisoStock = '';
        if (producto.existencia <= 0) {
          avisoStock = `<div class="alert alert-warning" role="alert" style="padding: 4px;margin-bottom: 5px;">Envianos un <a href="https://wa.me/523316581650?text=Quiero%20comprobar%20la%20existencia%20del%20producto%20${producto.clave}" target="_blank">WhatsApp</a>, para comprobar la existencia del producto</div>`;
        } else {
          avisoStock = `<div class="alert alert-success" role="alert" style="padding: 4px;margin-bottom: 5px;">Articulo disponible. ¿Tienes dudas sobre el producto? Envianos un <a href="https://wa.me/523316581650?text=Tengo%20dudas%20sobre%20ek%20producto%20${producto.clave}" target="_blank">WhatsApp</a></div>`
        }

        var precioHTML = '';
        if (producto.promocion != null) {

          var porcentajeDescuento = parseFloat((producto.precio * producto.promocion.prom_descuento) / 100);
          var precioConDescuento = parseFloat(producto.precio - porcentajeDescuento);

          var precioHTML = `<ins>$ ${numberFormat(precioConDescuento)} </ins><del>$ ${numberFormat(producto.precio)}</del>`
          
        } else {

          var precioHTML = `<ins>$ ${numberFormat(producto.precio)} </ins>`

        }

        var html = `<div class="col-12"><div class="row">
                        <div class="col-sm-12 col-md-4 col-lg-4"><div class="media-grid-producto"><img src="${imagen}"/></div></div>
                        <div class="col-sm-12 col-md-8 col-lg-8">
                          <div class="caption">
                            <h4 class="caption-title"><a href="/producto/${producto.id}">${producto.descripcion}</a></h4><br>
                            <div class="price">${precioHTML}</div><br>
                            <div>${avisoStock}</div>
                            <div class="buttons"><a onclick="productoCarrito(${producto.id})" class="btn btn-theme btn-theme-transparent btn-icon-left" href="javascript:;"><i class="fa fa-shopping-cart"></i>Agregar al carrito</a></div>
                            <div class="notifiacion-carrito-${producto.id}"></div>
                          </div>
                        </div>
                      </div></div>`;
        $(`.notificacion-stock-${producto.id}`).html(`<div class="alert alert-info" role="alert">La cantidad de stock diponsible es de: ${producto.existencia} pieza(s)</div>`);
        $('.contiene_productos .row#contieneProductosGrid').append(html);

      });
    });

    $('#vistaGrid').click(function () {

      localStorage.setItem('viewProductos', 'grid');

      $('.contiene_productos .row#contieneProductosGrid').html('');

      var productos = JSON.parse(localStorage.getItem('productos'));

      productos.forEach(producto => {

        var imagen = (producto.imagenes.length > 0) ? `data:image/png;base64,${producto.imagenes[0].ima_imagen}` : '/img/producto-no-encontrado.jpg';

        var avisoStock = '';
        if (producto.existencia <= 0) {
          avisoStock = `<div class="alert alert-warning" role="alert" style="padding: 4px;margin-bottom: 5px;">Envianos un <a href="https://wa.me/523316581650?text=Quiero%20comprobar%20la%20existencia%20del%20producto%20${producto.clave}" target="_blank">WhatsApp</a>, para comprobar la existencia del producto</div>`;
        } else {
          avisoStock = `<div class="alert alert-success" role="alert" style="padding: 4px;margin-bottom: 5px;">Articulo disponible. ¿Tienes dudas sobre el producto? Envianos un <a href="https://wa.me/523316581650?text=Tengo%20dudas%20sobre%20ek%20producto%20${producto.clave}" target="_blank">WhatsApp</a></div>`
        }

        var precioHTML = '';
        if (producto.promocion != null) {

          var porcentajeDescuento = parseFloat((producto.precio * producto.promocion.prom_descuento) / 100);
          var precioConDescuento = parseFloat(producto.precio - porcentajeDescuento);

          var precioHTML = `<ins>$ ${numberFormat(precioConDescuento)} </ins><del>$ ${numberFormat(producto.precio)}</del>`
          
        } else {

          var precioHTML = `<ins>$ ${numberFormat(producto.precio)} </ins>`

        }

        var html = `<div class="col-sm-6 col-md-4 col-lg-4">
                        <div class="thumbnail no-border no-padding thumbnail__media_productos">
                          <div class="media media_productos"><img src="${imagen}"/></div>
                          <div class="caption text-center">
                              <h4 class="caption-title"><a href="/producto/${producto.id}">${producto.descripcion}</a></h4>
                              <div class="price">${precioHTML}</div>
                              <div>${avisoStock}</div>
                              <div class="buttons"><a onclick="productoCarrito(${producto.id})" class="btn btn-theme btn-theme-transparent btn-icon-left" href="javascript:;"><i class="fa fa-shopping-cart"></i>Agregar al carrito</a></div>
                            <div class="notifiacion-carrito-${producto.id}"></div>
                          </div>
                        </div>
                      </div>`;

        $('.contiene_productos .row#contieneProductosGrid').append(html);

      });
    });

  }

  async categorias() {
    var categorias = await axios(`${URL_API}/categorias`);

    categorias.data.rows.forEach(categoria => {

      var html = `<li><a href="/tienda?categoria=${categoria.id}">${categoria.nombre}</a></li>`

      $('.contiene_lista_de_categorias').append(html);

    })
  }

  static async productos(skip = 0, take = 9) {

    var categoria = $('#categoria').val();
    var departamento = $('#departamento').val();
    var query = $('#query').val();

    var productos = await axios(`${URL_API}/productos`, {
      params: { categoria: categoria, departamento: departamento, skip: skip, take: take, query: query }
    });

    if (productos.data.registros > 0) {
      $('#muestraMas').show()
    } else {
      $('#muestraMas').hide()
    }

    $('.contiene_cantidad').html(productos.data.registros);

    if (productos.status == 200) {

      localStorage.setItem('productos', JSON.stringify(productos.data.rows));

      productos.data.rows.forEach(producto => {

        var imagen = (producto.imagenes.length > 0) ? `data:image/png;base64,${producto.imagenes[0].ima_imagen}` : '/img/producto-no-encontrado.jpg';

        var avisoStock = '';
        if (producto.existencia <= 0) {
          avisoStock = `<div class="alert alert-warning" role="alert" style="padding: 4px;margin-bottom: 5px;">Envianos un <a href="https://wa.me/523316581650?text=Quiero%20comprobar%20la%20existencia%20del%20producto%20${producto.clave}" target="_blank">WhatsApp</a>, para comprobar la existencia del producto</div>`;
        } else {
          avisoStock = `<div class="alert alert-success" role="alert" style="padding: 4px;margin-bottom: 5px;">Articulo disponible. ¿Tienes dudas sobre el producto? Envianos un <a href="https://wa.me/523316581650?text=Tengo%20dudas%20sobre%20ek%20producto%20${producto.clave}" target="_blank">WhatsApp</a></div>`
        }

        var precioHTML = '';
        if (producto.promocion != null) {

          var porcentajeDescuento = parseFloat((producto.precio * producto.promocion.prom_descuento) / 100);
          var precioConDescuento = parseFloat(producto.precio - porcentajeDescuento);

          var precioHTML = `<ins>$ ${numberFormat(precioConDescuento)} </ins><del>$ ${numberFormat(producto.precio)}</del>`
          
        } else {

          var precioHTML = `<ins>$ ${numberFormat(producto.precio)} </ins>`

        }

        if (localStorage.getItem('viewProductos') == 'grid') {

          var html = `<div class="col-sm-6 col-md-4 col-lg-4">
                        <div class="thumbnail no-border no-padding thumbnail__media_productos">
                          <div class="media media_productos"><img src="${imagen}"/></div>
                          <div class="caption text-center">
                              <h4 class="caption-title"><a href="/producto/${producto.id}">${producto.descripcion}</a></h4>
                              <div class="price">${precioHTML}</div>
                              <div>${avisoStock}</div>
                              <div class="buttons"><a onclick="productoCarrito(${producto.id})" class="btn btn-theme btn-theme-transparent btn-icon-left" href="javascript:;"><i class="fa fa-shopping-cart"></i>Agregar al carrito</a></div>
                              <div class="notifiacion-carrito-${producto.id}"></div>
                          </div>
                        </div>
                      </div>`;

        } else {

          var html = `<div class="col-12"><div class="row">
                        <div class="col-sm-12 col-md-4 col-lg-4"><div class="media-grid-producto"><img src="${imagen}"/></div></div>
                        <div class="col-sm-12 col-md-8 col-lg-8">
                          <div class="caption">
                            <h4 class="caption-title"><a href="/producto/${producto.id}">${producto.descripcion}</a></h4><br>
                            <div class="price">${precioHTML}</div><br>
                            <div>${avisoStock}</div>
                            <div class="buttons"><a onclick="productoCarrito(${producto.id})" class="btn btn-theme btn-theme-transparent btn-icon-left" href="javascript:;"><i class="fa fa-shopping-cart"></i>Agregar al carrito</a></div>
                              <div class="notifiacion-carrito-${producto.id}"></div>
                          </div>
                        </div>
                      </div></div>`;
        }



        $('.contiene_productos .row#contieneProductosGrid').append(html);

      });
    }

  }

}