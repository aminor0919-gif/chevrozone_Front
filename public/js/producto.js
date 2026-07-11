/**
 *
 * Se crea clase de Productos
 *
 * @author Alexander Aceves <hola@aaceves.com>
 * @version 1.0.0
 * 
*/
class Producto {

  async productoEventos() {

    // function para agregar los productos relacionados
    this.productosRelacionados();

    // funciona para llenar la informacion de prodcuto
    this.producto();


    // cacha el evento click para agregar el producto al carrito
    $('.btn-agrega-producto-carrito').click(function () {
      var producto_id = $('#producto_id').val();
      var stock = $('#qty-stock').val();

      productoCarrito(producto_id);
      // if (stock > 0) {
      //   productoCarrito(producto_id)
      // } else {
      //   $('.notify').html(`<div class="alert alert-info" role="alert">La cantidad de stock diponsible es de: ${stock} pieza(s)</div>`);
      // }

    });

    $('.add-quantity').click(function () {

      var quantity = parseInt($('.qty').val());
      var stock = $('#qty-stock').val();
      $('.qty').val(parseInt(quantity + 1))

      // comprueba que la cantidad sea menor a la de stock
      // if (parseInt(quantity + 1) <= stock) {
      //   $('.qty').val(parseInt(quantity + 1));
      // } else {
      //   $('.notify').html(`<div class="alert alert-info" role="alert">La cantidad de stock diponsible es de: ${stock} pieza(s)</div>`);
      // }

    })

    // evento para reducir la cantidad de productos
    $('.rmv-quantity').click(function () {
      var quantity = parseInt($('.qty').val());
      if (quantity > 1) {
        $('.qty').val(parseInt(quantity - 1));
      }
    })
  }

  async producto() {

    var producto_id = $('#producto_id').val();
    var producto = await axios(`${URL_API}/producto?producto_id=${producto_id}`);

    var { pro_descripcion, pro_existencia, pro_precio, imagenes, pro_clave, pro_clave_alterna, promocion } = producto.data.row;

    if (pro_existencia <= 0) {
      $('.notificacion-stock').html(`<div class="alert alert-warning" role="alert" style="padding: 4px;margin-bottom: 5px;">Envianos un <a href="https://wa.me/523316581650?text=Quiero%20comprobar%20la%20existencia%20del%20producto%20${pro_clave}" target="_blank">WhatsApp</a>, para comprobar la existencia del producto</div>`)
    } else {
      $('.notificacion-stock').html(`<div class="alert alert-success" role="alert" style="padding: 4px;margin-bottom: 5px;">Articulo disponible. ¿Tienes dudas sobre el producto? Envianos un <a href="https://wa.me/523316581650?text=Tengo%20dudas%20sobre%20ek%20producto%20${pro_clave}" target="_blank">WhatsApp</a></div>`);
    }

    if (promocion != null) {
      var porcentajeDescuento = parseFloat((pro_precio * promocion.prom_descuento) / 100);
      var precioConDescuento = parseFloat(pro_precio - porcentajeDescuento);
      $('.product-price').html(`<ins>$ ${numberFormat(precioConDescuento)} </ins> <del>$ ${numberFormat(pro_precio)}</del>`);
    } else {
      $('.product-price').html(`$ ${numberFormat(pro_precio)} MXN`);
    }

    $('.product-title').html(pro_descripcion);

    $('.stock').html(pro_existencia.split('.')[0]);
    $('#qty-stock').val(parseInt(pro_existencia.split('.')[0]));

    $('.product-text').html(pro_descripcion);

    var imagen = (imagenes.length > 0) ? `data:image/png;base64,${imagenes[0].ima_imagen}` : '/img/producto-no-encontrado.jpg';
    $('.product-single-thumbnail').html(`<img class="img-responsive" src="${imagen}" alt=""/>`);

    $('.clave').html(pro_clave);
    $('.clave_alterna').html(pro_clave_alterna);

  }

  async productosRelacionados() {

    var productosRelacionados = await axios(`${URL_API}/productos/mas-nuevos`);

    productosRelacionados.data.rows.forEach(producto => {

      var html = `<div class="col-md-3 col-sm-6">
                      <div class="thumbnail no-border no-padding">
                          <div class="media media_productos"><img src="data:image/png;base64,${producto.imagenes[0].ima_imagen || ''}" alt=""/></div>
                          <div class="caption text-center">
                              <h4 class="caption-title"><a href="/producto/${producto.id}">${producto.descripcion}</a></h4>
                              <div class="price"><ins>$${numberFormat(producto.precio)}</ins></div>
                              <div class="buttons"><a onclick="productoCarrito(${producto.id})" class="btn btn-theme btn-theme-transparent btn-icon-left" href="#"><i class="fa fa-shopping-cart"></i>Agregar al carrito</a></div>
                              <div class="notifiacion-carrito"></div>
                          </div>
                      </div>
                  </div>`

      $('.productos-relacionados').append(html);

    });

  }

}