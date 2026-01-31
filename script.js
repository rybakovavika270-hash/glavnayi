document.addEventListener('DOMContentLoaded', function() {
    // Элементы страницы
    const colorButtons = document.querySelectorAll('.color-btn');
    const frameTitle = document.getElementById('frame-title');
    const contentFrame = document.getElementById('content-frame');
    const refreshButton = document.getElementById('refresh-btn');
    const message = document.getElementById('message');
    
    // Цветовые темы
    const colorThemes = {
        pink: {
            title: 'планировщик событий',
            gradient: 'linear-gradient(135deg, #fff5f5 0%, #fff0f5 100%)',
            frameGradient: 'linear-gradient(90deg, #ffeff7, #ffeaf2)',
            message: 'запланируйте событие'
        },
        purple: {
            title: 'генератор имен', 
            gradient: 'linear-gradient(135deg, #f8f7ff 0%, #f8f0ff 100%)',
            frameGradient: 'linear-gradient(90deg, #f5f1ff, #f0e8ff)',
            message: 'сгенирируйте имя'
        },
        blue: {
            title: 'компьютерная викторина',
            gradient: 'linear-gradient(135deg, #f0f8ff 0%, #f0faff 100%)',
            frameGradient: 'linear-gradient(90deg, #edf7ff, #e8f5ff)',
            message: 'пройдите викторину'
        },
        green: {
            title: 'калькулятор',
            gradient: 'linear-gradient(135deg, #f0fff8 0%, #f0fff5 100%)',
            frameGradient: 'linear-gradient(90deg, #e8fff0, #e0ffea)',
            message: 'можете посчитать что угодно'
        },
        yellow: {
            title: 'генератор паролей',
            gradient: 'linear-gradient(135deg, #fffff0 0%, #fffef0 100%)',
            frameGradient: 'linear-gradient(90deg, #fffee8, #fffce0)',
            message: 'создайте надежный пароль'
        }
    };
    
    // Показ сообщения
    function showMessage(text) {
        message.textContent = text;
        message.style.opacity = '1';
        
        setTimeout(() => {
            message.style.opacity = '0';
        }, 3000);
    }
    
    // Применение цветовой темы
    function applyColorTheme(color) {
        const theme = colorThemes[color];
        
        // Изменение фона body
        document.body.style.background = theme.gradient;
        
        // Изменение заголовка фрейма
        frameTitle.textContent = theme.title;
        
        // Изменение градиента заголовка фрейма
        const frameHeader = document.querySelector('.frame-header');
        frameHeader.style.background = theme.frameGradient;
        
        // Показ сообщения
        showMessage(theme.message);
        
        // Сохранение темы в localStorage
        localStorage.setItem('selectedColorTheme', color);
    }
    
    // Обработчики для кнопок цветов
    colorButtons.forEach(button => {
        button.addEventListener('click', function() {
            const color = this.getAttribute('data-color');
            applyColorTheme(color);
            
            // Добавьте сюда свои ссылки для каждого цвета
            
            if (color === 'pink') {
                 contentFrame.src = 'https://rybakovavika270-hash.github.io/planiirr/';
             } else if (color === 'purple') {
                contentFrame.src = 'https://rybakovavika270-hash.github.io/nome/';
            } else if (color === 'blue') {
                contentFrame.src = 'https://rybakovavika270-hash.github.io/viktorina/';
            } else if (color === 'green') {
                contentFrame.src = 'https://rybakovavika270-hash.github.io/kalkyl/';
            } else if (color === 'yellow') {
                contentFrame.src = 'https://rybakovavika270-hash.github.io/parolii/';
             } 
            
            // Удаление активного класса со всех кнопок
            colorButtons.forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Добавление активного класса к текущей кнопке
            this.classList.add('active');
        });
    });
    
    // Кнопка обновления фрейма
    refreshButton.addEventListener('click', function() {
        contentFrame.src = contentFrame.src;
        showMessage('Фрейм обновлен!');
    });
    
    // Восстановление темы из localStorage
    const savedTheme = localStorage.getItem('selectedColorTheme');
    if (savedTheme && colorThemes[savedTheme]) {
        applyColorTheme(savedTheme);
        
        // Активация соответствующей кнопки
        colorButtons.forEach(button => {
            if (button.getAttribute('data-color') === savedTheme) {
                button.classList.add('active');
            }
        });
    } else {
        // Применение темы по умолчанию при первой загрузке
        applyColorTheme('pink');
        colorButtons[0].classList.add('active');
    }
    
    // Анимация карточек при прокрутке
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Наблюдение за карточками
    document.querySelectorAll('.color-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
    
    // Показ приветственного сообщения
    setTimeout(() => {
        showMessage('Добро пожаловать на сайт! Выберите функцию из меню.');
    }, 1000);
});