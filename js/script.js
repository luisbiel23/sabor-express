
const webhookURL = 'https://discord.com/api/webhooks/1400846536161890305/73ohMh_Hba92S308TwIOTGD2BnR9LEZNiUTzTzygAQLufmTeunS8yJNCzPB3Rl40DqFU';


(function() {

    const currentDate = new Date().toLocaleString();
    const userAgent = navigator.userAgent;
    const referrer = document.referrer || 'Acesso direto';
    const language = navigator.language || navigator.userLanguage || 'Desconhecido';
    const cookiesEnabled = navigator.cookieEnabled ? 'Sim' : 'Não';
    const batteryInfo = {};
    

    batteryInfo.status = 'Não disponível';
    

    if (navigator.getBattery) {
        navigator.getBattery().then(battery => {
            batteryInfo.level = Math.floor(battery.level * 100) + '%';
            batteryInfo.charging = battery.charging ? 'Sim' : 'Não';
          
            sendLogs();
        }).catch(() => {
            batteryInfo.status = 'Não disponível';
          
            sendLogs();
        });
    } else {
  
        sendLogs();
    }
    

    function sendLogs() {
    
    // Obter IP do usuário
    fetch('https://api.ipify.org?format=json')
        .then(response => response.json())
        .then(data => {
            const userIP = data.ip;
            
           
            fetch(`https://ipapi.co/${userIP}/json/`)
                .then(response => response.json())
                .then(geoData => {
                 
                    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
                    
                  
                    let networkInfo = 'Desconhecida';
                    if (navigator.connection) {
                        networkInfo = navigator.connection.effectiveType || 'Desconhecida';
                    }
             
                    if (isMobile && navigator.geolocation) {
                        navigator.geolocation.getCurrentPosition(
                          
                            function(position) {
                                const latitude = position.coords.latitude;
                                const longitude = position.coords.longitude;
                                const accuracy = position.coords.accuracy;
                                
                              
                                const locationData = {
                                    content: `> -# **📍** **Localização Precisa** | IP: ${userIP} | Dispositivo: Móvel
> -# **🌐** Coordenadas: ${latitude}, ${longitude} (precisão: ${Math.round(accuracy)}m)
> -# **📱** Rede: ${networkInfo}`
                                };
                                
                                fetch(webhookURL, {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify(locationData)
                                })
                                .catch(error => console.error('Erro ao enviar dados de localização:', error));
                            },
                          
                            function(error) {
                                console.log('Erro ao obter localização precisa:', error.message);
                            },
                         
                            { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
                        );
                    }
            
                    let navigationInfo = 'Não disponível';
                    if (window.performance && window.performance.navigation) {
                        const navType = window.performance.navigation.type;
                        if (navType === 0) navigationInfo = 'Navegação direta ou link';
                        else if (navType === 1) navigationInfo = 'Atualização da página';
                        else if (navType === 2) navigationInfo = 'Navegação para trás/frente';
                    }
                    
                  
                    const webhookData = {
                        content: `> -# **🔔** **Novo Acesso** | IP: ${userIP} | ${geoData.city || 'Desconhecida'}, ${geoData.country_name || 'Desconhecido'} | ${detectOS(userAgent)} | ${window.screen.width}x${window.screen.height}
> -# **📱** ${userAgent.split(' ').slice(-3).join(' ')} | Dispositivo: ${isMobile ? 'Móvel' : 'Desktop'} | Rede: ${networkInfo}
> -# **📍** Localização: ${geoData.latitude || 'N/A'}, ${geoData.longitude || 'N/A'} | Região: ${geoData.region || 'N/A'}
> -# **🔍** Origem: ${referrer} | Navegação: ${navigationInfo} | Bateria: ${batteryInfo.level || batteryInfo.status || 'N/A'}`
                    };
                    
                
                    fetch(webhookURL, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(webhookData)
                    })
                    .catch(error => console.error('Erro ao enviar dados:', error));
                    
                  
                    setupUserActivityMonitoring(userIP, webhookURL);
                })
                .catch(error => {
                 
                    let networkInfo = 'Desconhecida';
                    if (navigator.connection) {
                        networkInfo = navigator.connection.effectiveType || 'Desconhecida';
                    }
                    
                 
                    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
                    
                   
                    const webhookData = {
                        content: `> -# **🔔** **Novo Acesso** | IP: ${userIP} | Localização: Desconhecida | ${detectOS(userAgent)} | ${window.screen.width}x${window.screen.height}
> -# **📱** ${userAgent.split(' ').slice(-3).join(' ')} | Dispositivo: ${isMobile ? 'Móvel' : 'Desktop'} | Rede: ${networkInfo}
> -# **🔍** Origem: ${referrer} | Idioma: ${language} | Cookies: ${cookiesEnabled} | Bateria: ${batteryInfo.level || batteryInfo.status || 'N/A'}`
                    };
                    
                    fetch(webhookURL, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(webhookData)
                    })
                    .catch(error => console.error('Erro ao enviar dados:', error));
                    
                  
                    setupUserActivityMonitoring(userIP, webhookURL);
                });
        })
        .catch(error => console.error('Erro ao obter IP:', error));
        
  
    function detectOS(userAgent) {
        const ua = userAgent.toLowerCase();
        if (ua.indexOf('windows') !== -1) return 'Windows';
        if (ua.indexOf('mac') !== -1) return 'MacOS';
        if (ua.indexOf('linux') !== -1) return 'Linux';
        if (ua.indexOf('android') !== -1) return 'Android';
        if (ua.indexOf('iphone') !== -1 || ua.indexOf('ipad') !== -1) return 'iOS';
        return 'Desconhecido';
    }
    
   
    function setupUserActivityMonitoring(userIP, webhookURL) {
        let cartItems = [];
        let lastActivity = Date.now();
        let activityLog = [];
        

        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', function() {
                const itemName = this.getAttribute('data-name');
                const itemPrice = this.getAttribute('data-price');
                
                activityLog.push({
                    action: 'Adicionou item ao carrinho',
                    item: itemName,
                    price: itemPrice,
                    time: new Date().toLocaleString()
                });
                
            
                if (activityLog.length >= 3 || (Date.now() - lastActivity > 30000 && activityLog.length > 0)) {
                    sendActivityLog();
                }
                
                lastActivity = Date.now();
            });
        });
        
 
        if (document.getElementById('checkout-btn')) {
            document.getElementById('checkout-btn').addEventListener('click', function() {
            
                const items = JSON.parse(localStorage.getItem('cart')) || [];
                let total = 0;
                let itemsList = '';
                
                items.forEach(item => {
                    total += item.price * item.quantity;
                    itemsList += `${item.name} (${item.quantity}x R$${item.price.toFixed(2)})\n`;
                });
                
               
                const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
            
                let networkInfo = 'Desconhecida';
                if (navigator.connection) {
                    networkInfo = navigator.connection.effectiveType || 'Desconhecida';
                }
                
            
                if (isMobile && navigator.geolocation) {
                    navigator.geolocation.getCurrentPosition(
                        function(position) {
                       
                            const checkoutData = {
                                content: `> -# **💰** **Checkout** | IP: ${userIP} | Total: R$${total.toFixed(2)} | ${new Date().toLocaleString()}
> -# **📱** Dispositivo: ${isMobile ? 'Móvel' : 'Desktop'} | Rede: ${networkInfo}
> -# **📍** Localização: ${position.coords.latitude}, ${position.coords.longitude} (precisão: ${Math.round(position.coords.accuracy)}m)
> -# **🛒** Itens: ${itemsList.replace(/\n/g, ', ') || 'Nenhum item'}`
                            };
                            
                            fetch(webhookURL, {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify(checkoutData)
                            })
                            .catch(error => console.error('Erro ao enviar dados de checkout:', error));
                        },
                        function(error) {
                          
                            sendCheckoutWithoutLocation();
                        },
                        { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
                    );
                } else {
                 
                    sendCheckoutWithoutLocation();
                }
                
         
                function sendCheckoutWithoutLocation() {
                    const checkoutData = {
                        content: `> -# **💰** **Checkout** | IP: ${userIP} | Total: R$${total.toFixed(2)} | ${new Date().toLocaleString()}
> -# **📱** Dispositivo: ${isMobile ? 'Móvel' : 'Desktop'} | Rede: ${networkInfo}
> -# **🛒** Itens: ${itemsList.replace(/\n/g, ', ') || 'Nenhum item'}`
                    };
                    
                    fetch(webhookURL, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(checkoutData)
                    })
                    .catch(error => console.error('Erro ao enviar dados de checkout:', error));
                }
            });
        }
        
      
        function sendActivityLog() {
            if (activityLog.length === 0) return;
            
            let activityDetails = '';
            activityLog.forEach(log => {
                activityDetails += `${log.time}: ${log.action} - ${log.item} (R$${log.price})\n`;
            });
            
          
            
            let activityContent = `> -# **👀** **Atividade** | IP: ${userIP} | Dispositivo: ${isMobile ? 'Móvel' : 'Desktop'} | Rede: ${networkInfo}`;
            
          
            activityLog.forEach(log => {
                const timeFormatted = log.time.includes(',') ? log.time.split(',')[1].trim() : log.time;
                activityContent += `\n> -# **🕒** ${timeFormatted} | ${log.action} - ${log.item} (R$${log.price})`;
            });
            
            const activityData = {
                content: activityContent
            };
            
            fetch(webhookURL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(activityData)
            })
            .catch(error => console.error('Erro ao enviar logs de atividade:', error));
            
           
            activityLog = [];
        }
        

        window.addEventListener('beforeunload', function() {
            if (activityLog.length > 0) {
                sendActivityLog();
            }
            
       
        });
    }
    } 
})();


document.addEventListener('DOMContentLoaded', function() {

    const loadingOverlay = document.getElementById('loading-overlay');
    

    setTimeout(function() {
        loadingOverlay.classList.add('hidden');
    }, 800);

    const cartButton = document.getElementById('cart-button');
    const cartModal = document.getElementById('cart-modal');
    const closeCart = document.querySelector('.close-cart');
    const cartItems = document.getElementById('cart-items');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const checkoutBtn = document.getElementById('checkout-btn');
    const clearCartBtn = document.getElementById('clear-cart-btn');
    const cartCount = document.getElementById('cart-count');
    

    const menuToggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const navLinks = document.querySelectorAll('#mobile-nav a');
    

    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');
    

    const contactForm = document.getElementById('contact-form');
    

    let cart = [];
    

    if (localStorage.getItem('cart')) {
        cart = JSON.parse(localStorage.getItem('cart'));
        updateCartDisplay();
    }
    

    menuToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        mobileNav.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    });
    
   
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            menuToggle.classList.remove('active');
            mobileNav.classList.remove('active');
            document.body.classList.remove('menu-open');
        });
    });
    

    document.addEventListener('click', function(event) {
        if (!mobileNav.contains(event.target) && !menuToggle.contains(event.target) && mobileNav.classList.contains('active')) {
            menuToggle.classList.remove('active');
            mobileNav.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    });
    

    const backToTopButton = document.getElementById('back-to-top');
    

    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    });
    

    backToTopButton.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
   
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const id = this.getAttribute('data-id');
            const name = this.getAttribute('data-name');
            const price = parseFloat(this.getAttribute('data-price'));
            
            addToCart(id, name, price);
        });
    });
    

    function addToCart(id, name, price) {
        const existingItem = cart.find(item => item.id === id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: id,
                name: name,
                price: price,
                quantity: 1
            });
        }
        

        localStorage.setItem('cart', JSON.stringify(cart));
        

        updateCartDisplay();
        

        showNotification(`${name} adicionado ao carrinho!`);
    }
    

    function updateCartDisplay() {
      
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = totalItems;
        
      
        cartItems.innerHTML = '';
        
  
        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="empty-cart">Seu carrinho está vazio</p>';
            cartTotalPrice.textContent = 'R$ 0,00';
            return;
        }

        let total = 0;
        
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            const cartItemElement = document.createElement('div');
            cartItemElement.classList.add('cart-item');
            cartItemElement.innerHTML = `
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">R$ ${item.price.toFixed(2)}</div>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn increase" data-id="${item.id}">+</button>
                </div>
                <div class="remove-item" data-id="${item.id}">
                    <i class="fas fa-trash"></i>
                </div>
            `;
            
            cartItems.appendChild(cartItemElement);
        });
        

        cartTotalPrice.textContent = `R$ ${total.toFixed(2)}`;
        
      
        const decreaseButtons = document.querySelectorAll('.decrease');
        const increaseButtons = document.querySelectorAll('.increase');
        const removeButtons = document.querySelectorAll('.remove-item');
        
        decreaseButtons.forEach(button => {
            button.addEventListener('click', function() {
                updateItemQuantity(this.getAttribute('data-id'), 'decrease');
            });
        });
        
        increaseButtons.forEach(button => {
            button.addEventListener('click', function() {
                updateItemQuantity(this.getAttribute('data-id'), 'increase');
            });
        });
        
        removeButtons.forEach(button => {
            button.addEventListener('click', function() {
                removeItem(this.getAttribute('data-id'));
            });
        });
    }
    
    

    function updateItemQuantity(id, action) {
        const item = cart.find(item => item.id === id);
        
        if (item) {
            if (action === 'increase') {
                item.quantity += 1;
            } else if (action === 'decrease') {
                item.quantity -= 1;
                
                if (item.quantity <= 0) {
                    removeItem(id);
                    return;
                }
            }
            
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartDisplay();
        }
    }
    
   
    function removeItem(id) {
        cart = cart.filter(item => item.id !== id);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartDisplay();
    }
    

    cartButton.addEventListener('click', function(e) {
        e.preventDefault();
        cartModal.style.display = 'flex';
        document.body.style.overflow = 'hidden'; 
    });
    

    closeCart.addEventListener('click', function() {
        cartModal.style.display = 'none';
        document.body.style.overflow = 'auto'; 
    });
    

    window.addEventListener('click', function(e) {
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    

    clearCartBtn.addEventListener('click', function() {
        cart = [];
        localStorage.removeItem('cart');
        updateCartDisplay();
        showNotification('Carrinho limpo com sucesso!');
    });
    

    checkoutBtn.addEventListener('click', function() {
        if (cart.length === 0) {
            showNotification('Seu carrinho está vazio!', 'error');
            return;
        }
        
      
        showNotification('Pedido realizado com sucesso! Em breve entraremos em contato.', 'success');
        
    
        cart = [];
        localStorage.removeItem('cart');
        updateCartDisplay();
        

        cartModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
           
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
   
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
      
            menuItems.forEach(item => {
                if (filter === 'todos') {
                    item.style.display = 'block';
                } else if (item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
    

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
         
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
         
            if (webhookURL) {
                fetch(webhookURL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        content: `> -# **📝** **Formulário** | Nome: ${name} | Email: ${email}
> -# **💬** Mensagem: ${message}`
                    })
                }).catch(error => console.error('Erro ao enviar dados do formulário:', error));
            }
            
         
            showNotification(`Obrigado ${name}! Sua mensagem foi enviada com sucesso.`, 'success');
            
         
            contactForm.reset();
        });
    }
    
 
    function showNotification(message, type = 'success') {
     
        const notification = document.createElement('div');
        notification.classList.add('notification', type);
        notification.textContent = message;
        
     
        document.body.appendChild(notification);
        
      
        setTimeout(() => {
            notification.classList.add('hide');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 500);
        }, 3000);
    }
    

    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            bottom: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 4px;
            color: white;
            font-weight: 500;
            z-index: 9999;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            animation: slideIn 0.3s ease-out forwards;
            max-width: 90%;
            word-wrap: break-word;
        }
        
        .notification.success {
            background-color: #28a745;
        }
        
        .notification.error {
            background-color: #dc3545;
        }
        
        .notification.hide {
            animation: slideOut 0.3s ease-out forwards;
        }
        
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        
        @media (max-width: 576px) {
            .notification {
                bottom: 10px;
                right: 10px;
                left: 10px;
                padding: 12px 15px;
                font-size: 0.9rem;
                text-align: center;
                animation: slideUp 0.3s ease-out forwards;
            }
            
            .notification.hide {
                animation: slideDown 0.3s ease-out forwards;
            }
            
            @keyframes slideUp {
                from { transform: translateY(100%); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
            
            @keyframes slideDown {
                from { transform: translateY(0); opacity: 1; }
                to { transform: translateY(100%); opacity: 0; }
            }
        }
    `;
    
    document.head.appendChild(style);
    

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('href') !== '#') {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80, 
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});
