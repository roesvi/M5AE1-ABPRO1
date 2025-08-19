// Constructor de Producto en ES5
function Producto(id, nombre, precio, stock, imagen) {
    this.id = id;
    this.nombre = nombre;
    this.precio = precio;
    this.stock = stock;
    this.imagen = imagen;
}

// Variables globales
var productos = [];
var carrito = [];

// Función para cargar productos: prioriza localStorage, luego JSON
function cargarProductos(callback) {
    var productosGuardados = localStorage.getItem('productos');

    // Función auxiliar para mapear datos a instancias de Producto
    function mapearProductos(datos) {
        return datos.map(function(p) {
            return new Producto(p.id, p.nombre, p.precio, p.stock, p.imagen);
        });
    }

    if (productosGuardados) {
        // Si existen en localStorage, los carga desde ahí
        console.log("Cargando productos desde localStorage...");
        var productosData = JSON.parse(productosGuardados);
        productos = mapearProductos(productosData); // Mapeo
        if (typeof callback === 'function') {
            callback();
        }
    } else {
        // Si no, los carga desde el JSON y los guarda en localStorage
        console.log("Cargando productos desde productos.json...");
        var xhr = new XMLHttpRequest();
        xhr.open('GET', './productos.json', true);
        xhr.onreadystatechange = function() {
            if (xhr.readyState === 4) {
                if (xhr.status === 200) {
                    try {
                        var rawData = JSON.parse(xhr.responseText);
                        // Guardamos los datos crudos en localStorage
                        localStorage.setItem('productos', JSON.stringify(rawData.productos));
                        console.log("Productos guardados en localStorage.");

                        productos = mapearProductos(rawData.productos); // Mapeo
                        console.log("Productos instanciados:", productos);

                        if (typeof callback === 'function') {
                            callback();
                        }
                    } catch (e) {
                        console.error('Error al interpretar el JSON:', e);
                    }
                } else {
                    console.error('Error al cargar productos.json. Estado:', xhr.status);
                }
            }
        };
        xhr.send();
    }
}

// Función para formatear números como moneda chilena
function formatearMoneda(valor) {
    return "$" + valor.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Función para obtener el mensaje de stock
function obtenerMensajeStock(stock) {
    if (stock === 0) {
        return {
            mensaje: "AGOTADO",
            clase: "stock-none"
        };
    } else if (stock === 1) {
        return {
            mensaje: "¡ÚLTIMO PRODUCTO!",
            clase: "stock-last"
        };
    } else if (stock < 4) {
        return {
            mensaje: "Solo quedan " + stock + " unidades",
            clase: "stock-low"
        };
    } else {
        return {
            mensaje: "En stock",
            clase: "stock-high"
        };
    }
}

// Función para renderizar productos
function renderizarProductos() {
    var productsGrid = document.getElementById("productsGrid");
    var alertasContainer = document.getElementById("productAlerts");
    
    // Limpiar contenedores
    productsGrid.innerHTML = "";
    alertasContainer.innerHTML = "";
    
    // Verificar productos agotados
    var productosAgotados = productos.filter(function(producto) {
        return producto.stock === 0;
    });
    
    // Mostrar alerta si hay productos agotados
    if (productosAgotados.length > 0) {
        var alertaHTML = '<div class="alert alert-danger">';
        alertaHTML += '<i class="fas fa-exclamation-triangle"></i>';
        alertaHTML += '<div>';
        alertaHTML += '<strong>Atención:</strong> Algunos productos se encuentran agotados. ';
        alertaHTML += 'Estamos trabajando para reponer stock lo antes posible.';
        alertaHTML += '</div></div>';
        
        alertasContainer.innerHTML = alertaHTML;
    }
    
    // Renderizar cada producto
    productos.forEach(function(producto) {
        var stockInfo = obtenerMensajeStock(producto.stock);
        
        var productoHTML = '<div class="product-card">';
        productoHTML += '<div class="product-image">';
        productoHTML += '<img src="' + producto.imagen + '" alt="' + producto.nombre + '" class="product-image">';
        productoHTML += '</div>';
        productoHTML += '<div class="product-info">';
        productoHTML += '<h3 class="product-name">' + producto.nombre + '</h3>';
        productoHTML += '<div class="product-price">' + formatearMoneda(producto.precio) + '</div>';
        productoHTML += '<div class="product-stock ' + stockInfo.clase + '">' + stockInfo.mensaje + '</div>';
        
        // Botón para agregar al carrito (deshabilitado si no hay stock)
        if (producto.stock > 0) {
            productoHTML += '<button class="add-to-cart" onclick="agregarAlCarrito(' + producto.id + ')">';
            productoHTML += '<i class="fas fa-cart-plus"></i> Añadir al carrito';
            productoHTML += '</button>';
        } else {
            productoHTML += '<button class="add-to-cart" disabled>';
            productoHTML += '<i class="fas fa-ban"></i> Agotado';
            productoHTML += '</button>';
        }
        
        productoHTML += '</div></div>';
        
        productsGrid.innerHTML += productoHTML;
    });
}

// Función para renderizar el carrito
function renderizarCarrito() {
    var cartContainer = document.getElementById("cartContainer");
    var cartCount = document.getElementById("cartCount");
    
    // Actualizar contador
    cartCount.textContent = carrito.reduce(function(total, item) {
        return total + item.cantidad;
    }, 0);
    
    // Si el carrito está vacío
    if (carrito.length === 0) {
        cartContainer.innerHTML = '<div class="empty-cart">';
        cartContainer.innerHTML += '<i class="fas fa-shopping-cart"></i>';
        cartContainer.innerHTML += '<p>Tu carrito de compras está vacío</p>';
        cartContainer.innerHTML += '<p>¡Agrega algunos productos para comenzar!</p>';
        cartContainer.innerHTML += '</div>';
        return;
    }
    
    var carritoHTML = '<div class="cart-header">';
    carritoHTML += '<h3 class="cart-title">Productos seleccionados</h3>';
    carritoHTML += '<button class="clear-cart" onclick="limpiarCarrito()">';
    carritoHTML += '<i class="fas fa-trash"></i> Limpiar carrito';
    carritoHTML += '</button>';
    carritoHTML += '</div>';
    
    carritoHTML += '<div class="cart-items">';
    
    var totalCarrito = 0;
    
    // Renderizar cada item del carrito
    carrito.forEach(function(item) {
        var producto = productos.find(function(p) {
            return p.id === item.id;
        });
        
        var totalItem = producto.precio * item.cantidad;
        totalCarrito += totalItem;
        
        carritoHTML += '<div class="cart-item">';
        carritoHTML += '<div class="item-info">';
        carritoHTML += '<div class="item-image">';
        carritoHTML += '<img src="' + producto.imagen + '" alt="' + producto.nombre + '">';
        carritoHTML += '</div>';
        carritoHTML += '<div class="item-details">';
        carritoHTML += '<h3>' + producto.nombre + '</h3>';
        carritoHTML += '<div class="item-price">' + formatearMoneda(producto.precio) + '</div>';
        carritoHTML += '</div>';
        carritoHTML += '</div>';
        
        carritoHTML += '<div class="item-actions">';
        carritoHTML += '<div class="item-quantity">';
        carritoHTML += '<button class="quantity-btn" onclick="modificarCantidad(' + item.id + ', -1)" ' + (item.cantidad <= 1 ? 'disabled' : '') + '>-</button>';
        carritoHTML += '<input type="text" class="quantity-input" value="' + item.cantidad + '" readonly>';
        carritoHTML += '<button class="quantity-btn" onclick="modificarCantidad(' + item.id + ', 1)" ' + (item.cantidad >= producto.stock ? 'disabled' : '') + '>+</button>';
        carritoHTML += '</div>';
        carritoHTML += '<div class="item-total">' + formatearMoneda(totalItem) + '</div>';
        carritoHTML += '<button class="remove-item" onclick="eliminarDelCarrito(' + item.id + ')"><i class="fas fa-times"></i></button>';
        carritoHTML += '</div>';
        carritoHTML += '</div>';
    });
    
    carritoHTML += '</div>';
    
    // Resumen del carrito
    carritoHTML += '<div class="cart-summary">';
    carritoHTML += '<div class="summary-row">';
    carritoHTML += '<span>Subtotal:</span>';
    carritoHTML += '<span>' + formatearMoneda(totalCarrito) + '</span>';
    carritoHTML += '</div>';
    carritoHTML += '<div class="summary-row">';
    carritoHTML += '<span>Envío:</span>';
    carritoHTML += '<span>Gratis</span>';
    carritoHTML += '</div>';
    carritoHTML += '<div class="summary-row summary-total">';
    carritoHTML += '<span>Total:</span>';
    carritoHTML += '<span>' + formatearMoneda(totalCarrito) + '</span>';
    carritoHTML += '</div>';
    carritoHTML += '<button class="checkout-btn" onclick="finalizarCompra()">';
    carritoHTML += '<i class="fas fa-check"></i> Finalizar Compra';
    carritoHTML += '</button>';
    carritoHTML += '</div>';
    
    cartContainer.innerHTML = carritoHTML;
}

// Función para agregar producto al carrito
function agregarAlCarrito(id) {
    var producto = productos.find(function(p) {
        return p.id === id;
    });
    
    if (!producto || producto.stock <= 0) {
        alert("Este producto no está disponible");
        return;
    }
    
    var itemExistente = carrito.find(function(item) {
        return item.id === id;
    });
    
    if (itemExistente) {
        if (itemExistente.cantidad < producto.stock) {
            itemExistente.cantidad++;
        } else {
            alert("No hay suficiente stock para agregar más unidades de este producto");
        }
    } else {
        carrito.push({
            id: id,
            cantidad: 1
        });
    }
    
    renderizarCarrito();
}

// Función para modificar cantidad en el carrito
function modificarCantidad(id, cambio) {
    var item = carrito.find(function(i) {
        return i.id === id;
    });
    
    if (!item) return;
    
    var producto = productos.find(function(p) {
        return p.id === id;
    });
    
    var nuevaCantidad = item.cantidad + cambio;
    
    if (nuevaCantidad < 1) {
        eliminarDelCarrito(id);
        return;
    }
    
    if (nuevaCantidad > producto.stock) {
        alert("No hay suficiente stock para agregar más unidades de este producto");
        return;
    }
    
    item.cantidad = nuevaCantidad;
    renderizarCarrito();
}

// Función para eliminar producto del carrito
function eliminarDelCarrito(id) {
    carrito = carrito.filter(function(item) {
        return item.id !== id;
    });
    
    renderizarCarrito();
}

// Función para limpiar el carrito
function limpiarCarrito() {
    if (confirm("¿Estás seguro de que deseas vaciar el carrito?")) {
        carrito = [];
        renderizarCarrito();
    }
}

// Función para finalizar la compra
function finalizarCompra() {
    if (carrito.length === 0) {
        alert("El carrito está vacío");
        return;
    }
    
    // Verificar si hay productos agotados durante el proceso
    var productosAgotados = [];
    
    // Actualizar stock
    carrito.forEach(function(item) {
        var producto = productos.find(function(p) {
            return p.id === item.id;
        });
        
        if (producto) {
            producto.stock -= item.cantidad;
            
            // Si el stock llega a 0, agregar a la lista de productos agotados
            if (producto.stock === 0) {
                productosAgotados.push(producto.nombre);
            }
        }
    });
    
    // Guardar el stock actualizado en localStorage
    localStorage.setItem('productos', JSON.stringify(productos));
    
    // Limpiar carrito
    carrito = [];
    
    // Mostrar mensaje de confirmación
    alert("¡Compra realizada con éxito! Gracias por tu compra.");
    
    // Enviar correo si hay productos agotados
    if (productosAgotados.length > 0) {
        enviarCorreoProductosAgotados(productosAgotados);
    }
    
    // Actualizar la vista
    renderizarProductos();
    renderizarCarrito();
}

// Función para enviar correo (simulación)
function enviarCorreoProductosAgotados(productosAgotados) {
    console.log("Enviando correo al responsable...");
    console.log("Productos agotados después de la venta:");
    
    productosAgotados.forEach(function(nombre) {
        console.log("- " + nombre);
    });
    
    // En un entorno real, aquí se haría una petición al servidor
    alert("Se han agotado algunos productos. Se ha notificado al responsable para reponer stock.");
}

// Inicializar la aplicación
document.addEventListener("DOMContentLoaded", function() {
    cargarProductos(function() {
        renderizarProductos();
        renderizarCarrito();
    });
});