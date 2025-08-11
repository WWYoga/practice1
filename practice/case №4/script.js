// Модуль для работы с датами
const DateCalculator = {
    /**
     * Проверяет, является ли год високосным
     * @param {number} year - Год для проверки
     * @returns {boolean} - true если год високосный
     */
    isLeapYear: function(year) {
        return (year % 400 === 0) || (year % 100 !== 0 && year % 4 === 0);
    },
    
    /**
     * Парсит дату из строки формата дд.мм.гггг
     * @param {string} dateString - Строка с датой
     * @returns {Date|null} - Объект Date или null при ошибке
     */
    parseDate: function(dateString) {
        if (!/^\d{2}\.\d{2}\.\d{4}$/.test(dateString)) return null;
        
        const [day, month, year] = dateString.split('.').map(Number);
        const date = new Date(year, month - 1, day);
        
        // Проверка, что дата корректна и соответствует введенным значениям
        return date.getDate() === day && 
               date.getMonth() === month - 1 && 
               date.getFullYear() === year ? date : null;
    },
    
    /**
     * Вычисляет количество дней до Нового года от указанной даты
     * @param {Date} date - Начальная дата
     * @returns {number} - Количество дней до Нового года
     */
    calculateDaysToNewYear: function(date) {
        const year = date.getFullYear();
        let newYear = new Date(year, 11, 31);
        
        // Если дата уже после Нового года, берем следующий год
        if (date > newYear) {
            newYear = new Date(year + 1, 11, 31);
        }
        
        const diffTime = newYear - date;
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    }
};

// Основная функция расчета
function calculate() {
    const dateInput = document.getElementById('dateInput').value;
    const daysResult = document.getElementById('daysResult');
    const leapResult = document.getElementById('leapResult');
    
    // Валидация и парсинг
    const inputDate = DateCalculator.parseDate(dateInput);
    if (!inputDate) {
        daysResult.textContent = 'Ошибка: введите корректную дату в формате дд.мм.гггг';
        leapResult.textContent = '';
        return;
    }
    
    // Расчет дней
    const diffDays = DateCalculator.calculateDaysToNewYear(inputDate);
    daysResult.textContent = `До Нового года осталось: ${diffDays} дней`;
    
    // Проверка на високосный год
    const isLeap = DateCalculator.isLeapYear(inputDate.getFullYear());
    leapResult.textContent = `Год ${isLeap ? 'високосный' : 'не високосный'}`;
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('calculateBtn').addEventListener('click', calculate);
    
    // Можно добавить обработчик нажатия Enter в поле ввода
    document.getElementById('dateInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            calculate();
        }
    });
});